import { colors } from "./theme";

export const onboarding = [
  {
    title: "Share Your Problems",
    text: "Post everyday challenges you face in your community. From broken infrastructure to finding help, share what matters to you.",
    icon: "bulb-outline",
    color: colors.primary
  },
  {
    title: "Connect with Helpers",
    text: "Find community members who can help solve your problems. Volunteers can offer their skills, time, and expertise.",
    icon: "people-outline",
    color: colors.success
  },
  {
    title: "Discover Solutions",
    text: "Browse problems in your area and find AI-powered suggestions. Learn from solutions that worked for others.",
    icon: "search-outline",
    color: colors.purple
  },
  {
    title: "Make an Impact",
    text: "Earn reputation by helping others. Build trust in your community and become a recognized problem solver.",
    icon: "checkmark-done-outline",
    color: colors.green
  }
];

export const categories = [
  ["Transportation", 145, "car-outline", "#557BEF", "#E6EEFF"],
  ["Education", 89, "school-outline", "#EAA640", "#FFF1DC"],
  ["Technology", 234, "laptop-outline", "#8A52EA", "#F0E7FF"],
  ["Health", 167, "heart-outline", "#F35E64", "#FFE5E7"],
  ["Community", 312, "people-outline", "#32D99A", "#DFFAF0"],
  ["Environment", 78, "leaf-outline", "#49D95F", "#E6FAE8"],
  ["Business", 56, "briefcase-outline", "#45A7EE", "#E3F3FF"],
  ["Utilities", 123, "flash-outline", "#DCDD28", "#FBFCE2"],
  ["Safety", 91, "shield-outline", "#F6784A", "#FFEAE2"]
];

export const problems = [
  {
    id: "streetlight",
    author: "Sarah Chen",
    avatar: require("../assets/images/avatar-sarah.png"),
    time: "3/15/2024",
    status: "Open",
    title: "Broken streetlight on Oak Avenue causing safety concerns",
    excerpt: "The streetlight at the corner of Oak Avenue and 5th Street has been out for over two...",
    body: "The streetlight at the corner of Oak Avenue and 5th Street has been out for two weeks. This is causing safety issues for pedestrians, especially at night. Multiple residents have reported feeling unsafe walking in this area after dark.",
    category: "Safety",
    categoryColor: "#FFE6DD",
    categoryText: "#F36B43",
    location: "Oak Avenue & 5th Street",
    views: 234,
    comments: 12,
    helpers: 1
  },
  {
    id: "garden",
    author: "Alex Johnson",
    avatar: require("../assets/images/avatar-alex.png"),
    time: "3/14/2024",
    status: "In Progress",
    title: "Need help setting up community garden",
    excerpt: "Looking for volunteers to help establish a community garden in the vacant lot on Pine...",
    body: "Looking for volunteers to help establish a community garden in the vacant lot on Pine Street.",
    category: "Community",
    categoryColor: "#DFFAF0",
    categoryText: "#23C98A",
    location: "Pine Street Community Lot",
    views: 567,
    comments: 28,
    helpers: 2
  }
];

export const notifications = [
  ["New comment on your problem", "Sarah Chen commented on \"Broken streetlight on Oak Avenue\"", "chatbubble-outline", true],
  ["Someone wants to help!", "Mike Rodriguez volunteered to help with \"Community garden setup\"", "person-add-outline", true],
  ["Your problem is getting attention", "Your problem has reached 500 views!", "eye-outline", false],
  ["Problem marked as solved", "The bus route issue has been resolved", "checkmark-circle-outline", false]
];

export const aiSuggestions = [
  "Contact the city maintenance department at 311 to file a report.",
  "Ask nearby residents to submit matching reports to increase priority.",
  "Place a temporary reflective marker near the dark corner until repairs are complete."
];
