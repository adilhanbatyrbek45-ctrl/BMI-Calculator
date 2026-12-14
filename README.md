
# BMI Calculator with Node.js

## Student Information

Name: Adilkhan Batyrbek

Group: SE-2513

## 1. Objective

The objective of this assignment is to create a BMI Calculator using Node.js and Express.

The application allows users to enter their weight and height. The server calculates BMI and displays the result with its category.

## 2. Project Setup

First, I created a new Node.js project and initialized it using:

```bash
npm init -y
```

Then I installed Express:

```bash
npm install express
```

Screenshot:

![Project Setup](screenshots/scr1.png)

## 3. Express Server

I created the server.js file.

The server uses Express and listens on port 3000. It also uses middleware to process form data.

Screenshot:

![Express Server](screenshots/scr2.png)

## 4. HTML Form

I created an HTML page with two input fields for weight and height.

The form sends data to the /calculate-bmi endpoint using the POST method.

Screenshot:

![HTML Form](screenshots/scr3.png)

## 5. BMI Calculation

The server calculates BMI using this formula:

BMI = weight / (height * height)

The height is converted from centimeters to meters before calculation.

The application displays four categories:

- Underweight
- Normal weight
- Overweight
- Obese

Screenshot:

![BMI Result](screenshots/scr4.png)

## 6. Validation

I added input validation on both the client side and server side.

The application checks that weight and height are present, finite numbers, and greater than zero.

Screenshot:

![Validation](screenshots/scr5.png)

## 7. Styling

I used CSS to style the form, buttons, layout and BMI result.

Different colors are used for different BMI categories.

Screenshot:

![CSS Styling](screenshots/scr6.png)

## 8. Conclusion

During this assignment, I learned how to create a basic server using Node.js and Express.

I learned about GET and POST requests, routing, middleware, form data, server-side validation and BMI calculation.

The project helped me understand how a browser communicates with a server.
