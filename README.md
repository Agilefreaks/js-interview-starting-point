# Javascript Interview Starting Point

This repo will serve as a starting point for your code challenge. Feel free to change anything in order to complete it: Add modules, other tests, new packages etc.

## Steps

- Fork this repo
- Clone your fork
- Finish the exercise
- Push your best work

## Commands

```
yarn run start  # Run the main script
         dev    # Start development mode
         test   # Test the code
```

## Tools

- Write modern JS with [babel/preset-env](https://www.npmjs.com/package/@babel/preset-env)
- Test your code with [jest](https://www.npmjs.com/package/jest)

---

Good luck!

## Overview

You have been hired by a company that builds an app for coffee addicts. You are
responsible for taking the user’s location and returning a list of the three closest coffee shops.

## Input

The coffee shop list comes from an API defined in: https://api-challenge.agilefreaks.com/swagger/index.html?url=/v1/docs.json#/

It also requires a token, given by the same API.

The response of this API may fail occasionally. The program should handle the different responses.

Your program will be executed directly from the command line and will be provided two arguments in the following order: `<user x coordinate> <user y coordinate>`, such as

```
yarn start <user x coordinate> <user y coordinate>
```

## Output

Write a program that takes the user’s coordinates encoded as listed above and prints out a newline ­separated list of the three closest coffee shops (including distance from the user) in order of closest to farthest. These distances should be rounded to four decimal places.

Assume all coordinates lie on a flat plane.

The output should be very simple. No UI is required.

## Example

**Input**

`yarn start 47.6 -122.4`

**Example output**

```
Starbucks Seattle2, 0.0645
Starbucks Seattle, 0.0861
Starbucks SF, 10.0793
```
