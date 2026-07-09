package com.petconnect.automation.models;

public record RegisteredUser(
        String userId,
        String email,
        String authToken
) {
}
