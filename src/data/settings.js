// Scene settings that the art and photos understand. The place the teacher types is matched
// to the closest setting by keywords; anything else uses a plain room.

export const SCENE_SETTINGS = {
  canteen: { label: "Canteen", keywords: ["canteen", "cafeteria", "lunch", "tuck shop", "food"] },
  classroom: { label: "Classroom", keywords: ["class", "lesson", "teacher", "school room"] },
  playground: { label: "Playground", keywords: ["playground", "park", "break time", "outside", "garden", "game"] },
  library: { label: "Library", keywords: ["library", "book", "reading"] },
  room: { label: "Room", keywords: [] },
};

export function matchSceneSetting(placeDescription) {
  const normalisedPlace = placeDescription.toLowerCase();
  for (const [settingKey, setting] of Object.entries(SCENE_SETTINGS)) {
    if (setting.keywords.some((keyword) => normalisedPlace.includes(keyword))) return settingKey;
  }
  return "room";
}

// Example places offered as one-tap suggestions in wizard step 2.
export const PLACE_SUGGESTIONS = ["School canteen, lunch time", "Classroom, morning", "Playground at break time", "School library"];
