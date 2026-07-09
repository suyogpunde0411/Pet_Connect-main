package com.petconnect.automation.models;

public record TestUser(
        String name,
        String email,
        String password,
        String mobile,
        String address
) {
}
