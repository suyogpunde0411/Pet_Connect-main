package com.petconnect.automation.data;

import com.petconnect.automation.utils.RandomDataUtil;
import org.testng.annotations.DataProvider;

public final class UserDataProvider {
    private UserDataProvider() {
    }

    @DataProvider(name = "newUser")
    public static Object[][] newUser() {
        return new Object[][]{
                {RandomDataUtil.uniqueUser()}
        };
    }
}
