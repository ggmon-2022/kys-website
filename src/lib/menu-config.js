export const menuConfig = [
  {
    key: "home",
    path: "/",
  },
  {
    key: "martyrs",
    path: "/martyrs",
  },
  {
    key: "organization", // Translation key
    path: "#", // No link, just a trigger for dropdown
    subItems: [
      { key: "districts", path: "/districts" },
      { key: "leadership", path: "/leadership" },
      { key: "objectives", path: "/objectives" },
      { key: "history", path: "/history" }
    ]
  },
  {
    key: "resources",
    path: "#",
    subItems: [
      { key: "magazine", path: "/yukthirekha" }
    ]
  }
];
