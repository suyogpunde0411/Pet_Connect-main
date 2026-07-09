package com.petconnect.automation.pages;

import com.petconnect.automation.config.ConfigReader;
import com.petconnect.automation.utils.WaitUtil;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;

public class NavbarPage extends BasePage {
    private final By buyPetLink = By.xpath("//a[normalize-space()='Buy Pet']");
    private final By logoutButton = By.xpath("//button[normalize-space()='Logout']");

    public NavbarPage(WebDriver driver) {
        super(driver);
    }

    public boolean isLogoutVisible() {
        return !driver.findElements(logoutButton).isEmpty();
    }

    public void goToBuyPet() {
        click(buyPetLink);
    }

    public void logout() {
        click(logoutButton);
        WaitUtil.urlContains(driver, ConfigReader.get("base.url"));
    }
}
