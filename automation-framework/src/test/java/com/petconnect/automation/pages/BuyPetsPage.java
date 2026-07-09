package com.petconnect.automation.pages;

import com.petconnect.automation.utils.WaitUtil;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.ui.Select;

import java.util.List;

public class BuyPetsPage extends BasePage {
    private final By petCards = By.cssSelector(".grid > div");
    private final By petTypeFilter = By.cssSelector("select:first-of-type");
    private final By contactDetailsButtons = By.xpath("//button[normalize-space()='Contact Details']");
    private final By loadingText = By.xpath("//*[contains(normalize-space(), 'Loading available pets')]");

    public BuyPetsPage(WebDriver driver) {
        super(driver);
    }

    public void waitForPetsToLoad() {
        WaitUtil.wait(driver).until(webDriver -> webDriver.findElements(loadingText).isEmpty());
    }

    public void filterByPetType(String petType) {
        if (petType == null || petType.isBlank()) {
            return;
        }
        new Select(visible(petTypeFilter)).selectByVisibleText(petType);
    }

    public boolean hasAvailablePets() {
        List<WebElement> cards = driver.findElements(petCards);
        return !cards.isEmpty() && !driver.findElements(contactDetailsButtons).isEmpty();
    }

    public String openFirstPetAndReturnOrderId() {
        List<WebElement> buttons = driver.findElements(contactDetailsButtons);
        if (buttons.isEmpty()) {
            throw new IllegalStateException("No available pet cards found");
        }

        buttons.get(0).click();
        WaitUtil.urlContains(driver, "/pet-details/");
        String currentUrl = driver.getCurrentUrl();
        return currentUrl.substring(currentUrl.lastIndexOf('/') + 1);
    }
}
