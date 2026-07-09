package com.petconnect.automation.pages;

import com.petconnect.automation.utils.WaitUtil;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;

public class PetDetailsPage extends BasePage {
    private final By bookPetButton = By.xpath("//button[normalize-space()='Book Pet']");
    private final By ownerDetailsHeading = By.xpath("//*[normalize-space()='Owner Details']");

    public PetDetailsPage(WebDriver driver) {
        super(driver);
    }

    public boolean isLoaded() {
        return visible(ownerDetailsHeading).isDisplayed();
    }

    public void checkoutByBookingPet() {
        click(bookPetButton);
        WaitUtil.urlContains(driver, "/buy-pet");
    }
}
