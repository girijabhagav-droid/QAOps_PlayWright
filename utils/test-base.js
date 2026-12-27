const base  = require('@playwright/test')

exports.customtest=base.test.extend(

    {

        testDataForOrder: {
            productName: "ZARA COAT 3",
            email: "girija.bhagav@gmail.com",
            userPassword: "Girija@123"

        }


    }
)