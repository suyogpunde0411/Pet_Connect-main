package com.petconnect.automation.api;

import com.petconnect.automation.config.ConfigReader;
import com.petconnect.automation.models.RegisteredUser;
import com.petconnect.automation.models.TestUser;
import io.restassured.RestAssured;
import io.restassured.http.ContentType;
import io.restassured.response.Response;

import java.util.HashMap;
import java.util.Map;

import static io.restassured.RestAssured.given;

public class UserApiClient {
    public UserApiClient() {
        RestAssured.baseURI = ConfigReader.get("api.base.uri");
        RestAssured.basePath = ConfigReader.get("api.base.path");
    }

    public RegisteredUser register(TestUser user) {
        Map<String, Object> payload = new HashMap<>();
        payload.put("name", user.name());
        payload.put("mobile", user.mobile());
        payload.put("address", user.address());
        payload.put("email", user.email());
        payload.put("password", user.password());

        Response response = given()
                .contentType(ContentType.JSON)
                .body(payload)
                .when()
                .post("/signup")
                .then()
                .extract()
                .response();

        if (!Boolean.TRUE.equals(response.path("success"))) {
            throw new IllegalStateException("User registration failed: " + response.asString());
        }

        return new RegisteredUser(
                response.path("user._id"),
                user.email(),
                response.getCookie("token")
        );
    }
}
