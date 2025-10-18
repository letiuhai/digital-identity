#![no_std]

use soroban_sdk::{
    contract, contractimpl, contracttype, contracterror,
    Address, Env, String, Vec, BytesN,
};

#[contracterror]
#[derive(Copy, Clone, Debug, Eq, PartialEq, PartialOrd, Ord)]
#[repr(u32)]
pub enum IdentityError {
    NotInitialized = 1,
    AlreadyInitialized = 2,
    Unauthorized = 3,
    IdentityNotFound = 4,
    IdentityAlreadyExists = 5,
    CredentialNotFound = 6,
    CredentialRevoked = 7,
    InvalidInput = 8,
}

#[contracttype]
#[derive(Clone)]
pub enum DataKey {
    Admin,
    IdentityCount,
    Identity(Address),
    Credentials(Address),
}

#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
pub struct Identity {
    pub owner: Address,
    pub did: String,
    pub created_at: u64,
    pub is_active: bool,
    pub metadata_hash: String,
}

#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
pub struct Credential {
    pub id: BytesN<32>,
    pub holder: Address,
    pub issuer: Address,
    pub issued_at: u64,
    pub expires_at: u64,
    pub data_hash: String,
    pub is_revoked: bool,
}

#[contract]
pub struct DigitalIdentityContract;

#[contractimpl]
impl DigitalIdentityContract {
    pub fn initialize(env: Env, admin: Address) -> Result<(), IdentityError> {
        if env.storage().instance().has(&DataKey::Admin) {
            return Err(IdentityError::AlreadyInitialized);
        }
        env.storage().instance().set(&DataKey::Admin, &admin);
        env.storage().instance().set(&DataKey::IdentityCount, &0u64);
        Ok(())
    }

    pub fn register_identity(
        env: Env,
        owner: Address,
        did: String,
        metadata_hash: String,
    ) -> Result<(), IdentityError> {
        owner.require_auth();
        if env.storage().persistent().has(&DataKey::Identity(owner.clone())) {
            return Err(IdentityError::IdentityAlreadyExists);
        }
        let identity = Identity {
            owner: owner.clone(),
            did,
            created_at: env.ledger().timestamp(),
            is_active: true,
            metadata_hash,
        };
        env.storage().persistent().set(&DataKey::Identity(owner.clone()), &identity);
        let credentials: Vec<Credential> = Vec::new(&env);
        env.storage().persistent().set(&DataKey::Credentials(owner), &credentials);
        let mut count: u64 = env.storage().instance().get(&DataKey::IdentityCount).unwrap_or(0);
        count += 1;
        env.storage().instance().set(&DataKey::IdentityCount, &count);
        Ok(())
    }

    pub fn issue_credential(
        env: Env,
        holder: Address,
        issuer: Address,
        expires_at: u64,
        data_hash: String,
    ) -> Result<BytesN<32>, IdentityError> {
        issuer.require_auth();
        if !env.storage().persistent().has(&DataKey::Identity(holder.clone())) {
            return Err(IdentityError::IdentityNotFound);
        }
        let credential_id = Self::generate_credential_id(&env, &holder, &issuer);
        let credential = Credential {
            id: credential_id.clone(),
            holder: holder.clone(),
            issuer,
            issued_at: env.ledger().timestamp(),
            expires_at,
            data_hash,
            is_revoked: false,
        };
        let mut credentials: Vec<Credential> = env
            .storage()
            .persistent()
            .get(&DataKey::Credentials(holder.clone()))
            .unwrap_or(Vec::new(&env));
        credentials.push_back(credential);
        env.storage().persistent().set(&DataKey::Credentials(holder), &credentials);
        Ok(credential_id)
    }

    pub fn get_identity(env: Env, owner: Address) -> Result<Identity, IdentityError> {
        env.storage()
            .persistent()
            .get(&DataKey::Identity(owner))
            .ok_or(IdentityError::IdentityNotFound)
    }

    pub fn get_credentials(env: Env, holder: Address) -> Vec<Credential> {
        env.storage()
            .persistent()
            .get(&DataKey::Credentials(holder))
            .unwrap_or(Vec::new(&env))
    }

    pub fn get_identity_count(env: Env) -> u64 {
        env.storage()
            .instance()
            .get(&DataKey::IdentityCount)
            .unwrap_or(0)
    }

    fn generate_credential_id(env: &Env, holder: &Address, issuer: &Address) -> BytesN<32> {
        let timestamp = env.ledger().timestamp();
        let mut data = soroban_sdk::Bytes::new(env);
        data.extend_from_array(&timestamp.to_be_bytes());
        env.crypto().sha256(&data).into()
    }
}

mod test;
