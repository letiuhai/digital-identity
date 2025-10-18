#![cfg(test)]

use super::*;
use soroban_sdk::{testutils::Address as _, Address, Env, String};

#[test]
fn test_initialize() {
    let env = Env::default();
    let contract_id = env.register(DigitalIdentityContract, ());
    let client = DigitalIdentityContractClient::new(&env, &contract_id);
    let admin = Address::generate(&env);
    client.initialize(&admin);
    let result = client.try_initialize(&admin);
    assert!(result.is_err());
}

#[test]
fn test_register_identity() {
    let env = Env::default();
    env.mock_all_auths();
    let contract_id = env.register(DigitalIdentityContract, ());
    let client = DigitalIdentityContractClient::new(&env, &contract_id);
    let admin = Address::generate(&env);
    let user = Address::generate(&env);
    client.initialize(&admin);
    let did = String::from_str(&env, "did:stellar:user123");
    let metadata = String::from_str(&env, "QmHash123");
    client.register_identity(&user, &did, &metadata);
    let identity = client.get_identity(&user);
    assert_eq!(identity.owner, user);
    assert_eq!(identity.did, did);
    assert_eq!(identity.is_active, true);
    assert_eq!(client.get_identity_count(), 1);
}

#[test]
fn test_issue_credential() {
    let env = Env::default();
    env.mock_all_auths();
    let contract_id = env.register(DigitalIdentityContract, ());
    let client = DigitalIdentityContractClient::new(&env, &contract_id);
    let admin = Address::generate(&env);
    let user = Address::generate(&env);
    let issuer = Address::generate(&env);
    client.initialize(&admin);
    let did = String::from_str(&env, "did:stellar:user123");
    let metadata = String::from_str(&env, "QmHash123");
    client.register_identity(&user, &did, &metadata);
    let expires_at = env.ledger().timestamp() + 86400;
    let data_hash = String::from_str(&env, "QmCredentialData");
    let credential_id = client.issue_credential(&user, &issuer, &expires_at, &data_hash);
    let credentials = client.get_credentials(&user);
    assert_eq!(credentials.len(), 1);
    let credential = credentials.get(0).unwrap();
    assert_eq!(credential.id, credential_id);
    assert_eq!(credential.holder, user);
    assert_eq!(credential.issuer, issuer);
    assert_eq!(credential.is_revoked, false);
}
