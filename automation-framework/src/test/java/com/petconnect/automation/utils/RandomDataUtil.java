package com.petconnect.automation.utils;

import com.petconnect.automation.config.ConfigReader;
import com.petconnect.automation.models.TestUser;

import java.time.Instant;
import java.util.concurrent.ThreadLocalRandom;

public final class RandomDataUtil {
    private RandomDataUtil() {
    }

    public static TestUser uniqueUser() {
        long suffix = Instant.now().toEpochMilli() + ThreadLocalRandom.current().nextInt(1000, 9999);
        return new TestUser(
                "Automation User " + suffix,
                "automation.user." + suffix + "@example.com",
                ConfigReader.getOrDefault("test.user.password", "Password123"),
                "9" + String.valueOf(suffix).substring(0, 9),
                "Automation Test Address"
        );
    }
}
