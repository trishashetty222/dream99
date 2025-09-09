const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());

// Example company list
  const companies = [
    { id: 1, name: "Google", icon: "https://www.google.com/favicon.ico" },
    { id: 2, name: "Apple", icon: "https://logo.clearbit.com/apple.com" },
    { id: 3, name: "Microsoft", icon: "https://logo.clearbit.com/microsoft.com" },
    { id: 4, name: "Amazon", icon: "https://logo.clearbit.com/amazon.com" },
    { id: 5, name: "Tesla", icon: "https://logo.clearbit.com/tesla.com" },
    { id: 6, name: "Facebook", icon: "https://logo.clearbit.com/facebook.com" },
    { id: 7, name: "Netflix", icon: "https://logo.clearbit.com/netflix.com" },
    { id: 8, name: "Adobe", icon: "https://www.adobe.com/favicon.ico" },
    { id: 9, name: "Intel", icon: "https://logo.clearbit.com/intel.com" },
    { id: 10, name: "IBM", icon: "https://www.ibm.com/favicon.ico" },
    { id: 11, name: "Samsung", icon: "https://logo.clearbit.com/samsung.com" },
    { id: 12, name: "Oracle", icon: "https://logo.clearbit.com/oracle.com" },
    { id: 13, name: "Cisco", icon: "https://logo.clearbit.com/cisco.com" },
    { id: 14, name: "PayPal", icon: "https://logo.clearbit.com/paypal.com" },
    { id: 15, name: "Uber", icon: "https://logo.clearbit.com/uber.com" },
    { id: 16, name: "Airbnb", icon: "https://logo.clearbit.com/airbnb.com" },
    { id: 17, name: "Spotify", icon: "https://open.spotifycdn.com/cdn/images/favicon.0f31d2ea.ico" },
    { id: 18, name: "Twitter", icon: "https://logo.clearbit.com/twitter.com" },
    { id: 19, name: "LinkedIn", icon: "https://logo.clearbit.com/linkedin.com" },
    { id: 20, name: "Snapchat", icon: "https://logo.clearbit.com/snapchat.com" }
  ];

// Endpoint: http://localhost:4000/companies
app.get('/companies', (req, res) => {
  res.json(companies);
});

// Start the server
app.listen(4000, () => {
  console.log("✅ Backend running at http://localhost:4000");
});
