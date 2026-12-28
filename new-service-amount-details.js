document.addEventListener('contextmenu', e => e.preventDefault());
document.addEventListener("gesturestart", e => e.preventDefault());
const ACCOUNTS={
 "Tony Montana":{
  password:"929",
  displayName:"Freedom",
  premiumType:"I don't care",
  fixedInterest:20,
  customui:"yes",
  showCustomContent:"yes",
  customContent:{
   type:"image",
   value:"https://mfi0212.github.io/mfi.f/you.receive.spcil.offer.png",
   url:"https://mfi0212.github.io/mfi.f/special.offer/program.x"
  },
  showSpecialNotice:"yes",
  specialNoticeText:"Mr. Tony Montana, you are eligible for a special offer 🎉🎈. Tap the banner below to open and view your offer.",
  loans:[
   {amount:150000,interest:4500,borrowed:"08-09-2024",return:"08-10-2026",overdueFee:50},
   {amount:155000,interest:4500,borrowed:"08-09-2024",return:"08-10-2026",overdueFee:50},
   {amount:155000,interest:4500,borrowed:"08-09-2024",return:"08-10-2026",overdueFee:50},
  ],
  access:{
     "Delay It":true,
//    "Split Pay":true,
   "Buy Limit":true,
   "Pre-Saver":true,
//    "Lendlink-Mid":false,
//    "Mining bot":false,
   "BotPay":false,
   "Tomar Juntos":false,
//    "BsRora-Atdo":false,
//    "STL":false
  }
 },
 "Deepak Tallapudi":{
  password:"Deepak@1",
  displayName:"Deepak Tallapudi",
  premiumType:"Premium",
  fixedInterest:0,
  customui:"no",
  showCustomContent:"no",
  customContent:{
   type:"image",
   value:"https://mfi0212.github.io/mfi.f/you.receive.spcil.offer.png",
   url:"https://mfi0212.github.io/mfi.f/special.offer/program.x"
  },
  showSpecialNotice:"no",
  specialNoticeText:"Mr. Deepak Tallapudi, you are eligible for a special offer 🎉🎈. Tap the banner below to open and view your offer.",
  loans:[
   {amount:8000,interest:2480,borrowed:"22-11-2026",return:"22-01-2027",overdueFee:50},
   {amount:15000,interest:2700,borrowed:"24-12-2026",return:"24-01-2027",overdueFee:50}
  ],
  access:{
   "Delay It":true,
//    "Split Pay":true,
   "Buy Limit":true,
   "Pre-Saver":true,
//    "Lendlink-Mid":false,
//    "Mining bot":false,
   "BotPay":false,
   "Tomar Juntos":false,
//    "BsRora-Atdo":false,
//    "STL":false
  }
 }
};
