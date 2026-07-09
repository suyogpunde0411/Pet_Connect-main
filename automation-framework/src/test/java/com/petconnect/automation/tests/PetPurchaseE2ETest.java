package com.petconnect.automation.tests;

import com.petconnect.automation.api.UserApiClient;
import com.petconnect.automation.base.BaseTest;
import com.petconnect.automation.config.ConfigReader;
import com.petconnect.automation.data.UserDataProvider;
import com.petconnect.automation.db.MongoOrderRepository;
import com.petconnect.automation.models.RegisteredUser;
import com.petconnect.automation.models.TestUser;
import com.petconnect.automation.pages.BuyPetsPage;
import com.petconnect.automation.pages.LoginPage;
import com.petconnect.automation.pages.NavbarPage;
import com.petconnect.automation.pages.PetDetailsPage;
import com.petconnect.automation.utils.WaitUtil;
import org.testng.Assert;
import org.testng.SkipException;
import org.testng.annotations.Test;

public class PetPurchaseE2ETest extends BaseTest {

    @Test(dataProvider = "newUser", dataProviderClass = UserDataProvider.class)
    public void registerLoginBookPetAndVerifyOrder(TestUser testUser) {
        RegisteredUser registeredUser = new UserApiClient().register(testUser);

        LoginPage loginPage = new LoginPage(driver);
        loginPage.open().login(testUser.email(), testUser.password());
        WaitUtil.urlContains(driver, ConfigReader.get("base.url"));

        NavbarPage navbarPage = new NavbarPage(driver);
        Assert.assertTrue(navbarPage.isLogoutVisible(), "User should be logged in after UI login");

        navbarPage.goToBuyPet();

        BuyPetsPage buyPetsPage = new BuyPetsPage(driver);
        buyPetsPage.waitForPetsToLoad();
        buyPetsPage.filterByPetType(ConfigReader.getOrDefault("pet.search.type", ""));
        buyPetsPage.waitForPetsToLoad();

        if (!buyPetsPage.hasAvailablePets()) {
            throw new SkipException("No approved, verified, unsold pets are available for booking");
        }

        String orderId = buyPetsPage.openFirstPetAndReturnOrderId();

        PetDetailsPage petDetailsPage = new PetDetailsPage(driver);
        Assert.assertTrue(petDetailsPage.isLoaded(), "Pet details page should load before checkout");
        petDetailsPage.checkoutByBookingPet();

        try (MongoOrderRepository mongoOrderRepository = new MongoOrderRepository()) {
            Assert.assertTrue(
                    mongoOrderRepository.isBookedByBuyer(orderId, registeredUser.userId()),
                    "Booked pet/order should be marked sold and assigned to the buyer in MongoDB"
            );
        }

        navbarPage.logout();
        Assert.assertFalse(navbarPage.isLogoutVisible(), "Logout button should disappear after logout");
    }
}
