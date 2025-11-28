export const ottPlatforms = [
  {
    id: "amazon",
    name: "Amazon Prime Video",
    logo: "https://upload.wikimedia.org/wikipedia/commons/1/11/Amazon_Prime_Video_logo.svg",
    offers: ["Get 3 months at 50% off", "Free trial for 30 days"],
    plans: [
      { type: "basic", price: 249, duration: "month", quality: "HD (720p)" },
      { type: "mobile", price: 149, duration: "month", quality: "SD (480p)" },
      { type: "standard", price: 349, duration: "month", quality: "Full HD (1080p)" },
      { type: "premium", price: 449, duration: "month", quality: "4k + HDR" },
    ],
    features: [
      {
        name: "Resolution",
        values: { basic: "HD (720p)", mobile: "SD (480p)", standard: "Full HD (1080p)", premium: "4k + HDR" }
      },
      {
        name: "Supported Devices",
        values: { 
          basic: "Mobile Phone, Tablet, TV, Computer",
          mobile: "Mobile Phone, Tablet",
          standard: "Mobile Phone, Tablet, TV, Computer",
          premium: "Mobile Phone, Tablet, TV, Computer"
        }
      },
      {
        name: "Screens",
        values: { basic: 1, mobile: 1, standard: 2, premium: 4 }
      },
      {
        name: "Video and Sound Quality",
        values: { basic: "Good", mobile: "Fair", standard: "Great", premium: "Best" }
      },
      {
        name: "Devices your household can watch at the same time",
        values: { basic: 1, mobile: 1, standard: 2, premium: 4 }
      },
      {
        name: "Download Devices",
        values: { basic: 1, mobile: 1, standard: 2, premium: 4 }
      }
    ]
  },

  {
    id: "netflix",
    name: "Netflix",
    logo: "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg",
    plans: [
      { type: "basic", price: 199, duration: "month", quality: "HD (720p)" },
      { type: "mobile", price: 149, duration: "month", quality: "SD (480p)" },
    ],
    features: [
      {
        name: "Resolution",
        values: { basic: "HD (720p)", mobile: "SD (480p)" }
      },
      {
        name: "Supported Devices",
        values: { 
          basic: "Mobile Phone, Tablet, TV, Computer",
          mobile: "Mobile Phone, Tablet"
        }
      },
      {
        name: "Screens",
        values: { basic: 1, mobile: 1 }
      },
      {
        name: "Video and Sound Quality",
        values: { basic: "Good", mobile: "Fair" }
      },
      {
        name: "Download Devices",
        values: { basic: 1, mobile: 1 }
      }
    ]
  },

  {
    id: "hotstar",
    name: "Disney+ Hotstar",
    logo: "https://upload.wikimedia.org/wikipedia/commons/1/1e/Disney%2B_Hotstar_logo.svg",
    offers: ["Annual plan at ₹1499 - Save 40%"],
    plans: [
      { type: "mobile", price: 149, duration: "month", quality: "HD (720p)" },
      { type: "super", price: 199, duration: "month", quality: "Full HD (1080p)" },
    ],
    features: [
      {
        name: "Resolution",
        values: { mobile: "HD (720p)", super: "Full HD (1080p)" }
      },
      {
        name: "Supported Devices",
        values: { 
          mobile: "Mobile Phone",
          super: "Mobile Phone, Tablet, TV, Computer"
        }
      },
      {
        name: "Screens",
        values: { mobile: 1, super: 2 }
      },
      {
        name: "Video and Sound Quality",
        values: { mobile: "Good", super: "Great" }
      },
      {
        name: "Download Devices",
        values: { mobile: 1, super: 2 }
      }
    ]
  }
];
