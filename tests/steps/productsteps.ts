import{test,expect} from '@playwright/test'
import{createBdd} from 'playwright-bdd'
const {Given,When,Then}=createBdd();

When('user enters username', async ({}) => {
  // Step: When user enters username
  // From: tests\features\products.feature:5:1
});

When('user enters password', async ({}) => {
  // Step: And user enters password
  // From: tests\features\products.feature:6:1
});

Given('User is logged in', async ({}) => {
  // Step: Given User is logged in
  // From: tests\features\products.feature:11:1
});

When('User clicks on a product', async ({}) => {
  // Step: When User clicks on a product
  // From: tests\features\products.feature:12:1
});

Then('the product description is available', async ({}) => {
  // Step: Then the product description is available
  // From: tests\features\products.feature:13:1
});

When('user clicks on add to cart button', async ({}) => {
  // Step: When user clicks on add to cart button
  // From: tests\features\products.feature:14:1
});

Then('the product is added to the cart', async ({}) => {
  // Step: Then the product is added to the cart
  // From: tests\features\products.feature:15:1
});

When('User clicks on the cart menu', async ({}) => {
  // Step: When User clicks on the cart menu
  // From: tests\features\products.feature:16:1
});

Then('the cart is opened', async ({}) => {
  // Step: Then the cart is opened
  // From: tests\features\products.feature:17:1
});

Then('user is able to view the added product', async ({}) => {
  // Step: And user is able to view the added product
  // From: tests\features\products.feature:18:1
});