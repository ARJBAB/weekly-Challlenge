// // let $abc = "abc";
// // console.log($abc);

// // let abc = "bcd";
// // let ABC = "efg";
// // console.log(abc);
// // (console, log(ABC));
// // (console, log(abc === ABC));

// // let class = "class";
// // console.log(class);

// // let me = "olalekan";

// // if ( me = "olalekan"){
// //     console.log("you are damn right")
// // };

// // const age = prompt("please enter age");

// // if (age < 18) {
// //   console.log("Alice is under 18 years old");
// // }
// // else if (age >= 18 && age <= 21) {
// //   console.log("Alice is between the age of 18 and 21.");
// // }

// //  else if (age >= 21 && age <= 35) {
// //   console.log("Alice is between the age of 21 and 35.");
// // }

// // else {
// //   console.log("Alice is over 21 years old.");
// // }
// // loops
// // let myAge = 28;
// // for (let a = 0; a <= myAge; a++){
// //   console.log(a);
// //   if
// // // }  ;

// // function calcAge(birthYear){
// //    return 2026 - birthYear  ;

// // }

// // const myAge = calcAge(1997);
// // console.log(myAge);

// // const calcAge2 = function(birthYear){
// //   return 2026 - birthYear;
// // };

// // const age2 = calcAge2(1999);

// // console.log(age2)

// // let a = "hello";

// // function greet(){

// //   let b = " world";
// //   console.log(a + b);

// // }

// // function salute(){

// //   let b =  " Sir";
// //   console.log(a + b);

// // }

// // salute()

// // greet();

// // // console.log(a+ b);

// // const obj = {
// //   i: 10,
// //   b: () => console.log(this.i, this),
// //   c(){
// //     console.log(this.i, this )
// //   },

// // };
// // obj.b();
// // obj.c();
// // function createCar(brand, make, color, wheels, year, type){

// // return {
// //   brand,
// //   make,
// //   color,
// //   wheels,
// //   year,
// //   type,
// //   speed(carSpeed) {
// //     console.log(carSpeed)
// //   }
// // };

// // }

// // const car1 = createCar("honda", "civic", "red", 4, 2012, "sedan");
// // console.log(car1);
// // car1.speed("360km/h");

// // const car2 = createCar("BMW", "3rd Series", "purple", 4, 2022, "sedan");
// // console.log(car2);
// // car2.speed("700km/hr");

// // const car3 = createCar("Lexus", "RX 350", "Gold", 4, 2011, "SUV");
// // console.log(car3);
// // car3.speed("400km/hr");

// // function family(name, gender, occupation, complexion, age) {
// //   return {
// //     name,
// //     gender,
// //     occupation,
// //     complexion,
// //     age,
// //     relation(closeness) {
// //       console.log(closeness);
// //     },
// //     surname() {
// //       console.log("Olalekan");
// //     },
// //   };
// // }

// // const family1 = family("Rasheed", "Male", "Furniture", "fair", 21);
// // family1.relation("brother");
// // family1.surname();

// // console.log(family1);

// // const family2 = family("Funmilayo", "Female", "Traderr", "fair", 52);
// // family1.relation("Mother");
// // family1.surname();

// // console.log(family2);

// // const family3 = family("Lukman", "Male", "Elctrician", "dark", 25);
// // family3.relation("Immediate Brother");
// // family1.surname();

// // console.log(family3);


// const profile = {
//   id: "USR-001",
//   accountType: "individual",
//   status: "active",

//   personalInfo: {
//     firstName: "John",
//     lastName: "Doe",
//     fullName: "John Doe",
//     gender: "male",
//     dateOfBirth: "1995-04-12",
//     nationality: "Nigerian",

//     identification: {
//       idType: "National ID",
//       idNumber: "NIN-XXXXXXXXXXX",
//       verificationStatus: "verified",
//     },
//   },

//   contactInfo: {
//     email: {
//       primary: "john@example.com",
//       secondary: "john.doe@example.com",
//       verified: true,
//     },

//     phone: {
//       countryCode: "+234",
//       primary: "8012345678",
//       secondary: "8098765432",
//       verified: true,
//     },

//     address: {
//       country: "Nigeria",
//       state: "Lagos",
//       city: "Ikeja",
//       street: "4B Toyin Street",
//       postalCode: "100271",

//       geoLocation: {
//         latitude: 6.6018,
//         longitude: 3.3515,
//       },
//     },
//   },

//   vehicleInfo: {
//     ownsVehicle: true,

//     vehicles: [
//       {
//         vehicleId: "VEH-001",
//         type: "Car",
//         brand: "Toyota",
//         model: "Corolla",
//         year: 2018,
//         color: "Black",
//         plateNumber: "ABC-123XY",

//         documents:{
//           insurance: {
//             provider: "AXA Mansard",
//             policyNumber: "INS-456789",
//             expiryDate: "2026-12-31",
//             status: "active",
//           },

//           roadWorthiness: {
//             certificateNumber: "RW-90876",
//             expiryDate: "2026-08-20",
//             status: "valid",
//           },
//         },

//         emergencyDevice: {
//           hasDeviceInstalled: true,
//           deviceId: "ZE214S-EVD-B01-00088",
//           deviceType: "EVADE Emergency Alert Device",

//           deviceStatus: {
//             power: "online",
//             network: "connected",
//             gps: "active",
//             lastHeartbeat: "2026-05-17T10:30:00Z",
//           },
//         },
//       },
//     ],
//   },

//   emergencyContacts: [
//     {
//       contactId: "EMG-001",
//       name: "Jane Doe",
//       relationship: "Sister",
//       phone: "+2348011112222",
//       priority: 1,
//       notifyOnEmergency: true,
//     },
//     {
//       contactId: "EMG-002",
//       name: "Michael Smith",
//       relationship: "Friend",
//       phone: "+2348022223333",
//       priority: 2,
//       notifyOnEmergency: true,
//     },
//   ],

//   preferences: {
//     language: "English",
//     notification: {
//       email: true,
//       sms: true,
//       push: true,
//       whatsapp: false,

//       emergencyAlerts: {
//         crashDetected: true,
//         deviceOffline: true,
//         lowBattery: true,
//         locationSharing: true,
//       },
//     },

//     privacy: {
//       shareLocationWithEmergencyContacts: true,
//       shareDrivingData: false,
//       allowMarketingEmails: false,
//     },
//   },

//   subscription: {
//     plan: "Basic",
//     billingCycle: "monthly",
//     status: "active",

//     paymentMethod: {
//       type: "card",
//       cardBrand: "Visa",
//       last4Digits: "1234",
//       expiryMonth: "08",
//       expiryYear: "2027",
//     },

//     history: [
//       {
//         invoiceId: "INV-001",
//         amount: 5000,
//         currency: "NGN",
//         paymentStatus: "paid",
//         paymentDate: "2026-05-01",
//       },
//     ],
//   },

//   activity: {
//     lastLogin: "2026-05-17T09:15:00Z",
//     accountCreatedAt: "2026-01-10T12:00:00Z",

//     loginHistory: [
//       {
//         device: "iPhone 13",
//         ipAddress: "192.168.1.10",
//         location: "Lagos, Nigeria",
//         date: "2026-05-17T09:15:00Z",
//       },
//     ],

//     actions: {
//       totalLogins: 42,
//       surveysCompleted: 3,
//       incidentsReported: 1,
//     },
//   },

//   metadata: {
//     createdBy: "system",
//     createdAt: "2026-01-10T12:00:00Z",
//     updatedAt: "2026-05-17T10:30:00Z",

//     tags: ["vehicle-owner", "b2c-user", "evade-customer"],
//   },
// };




// console.log(profile.vehicleInfo.vehicles[0].documents.insurance);
