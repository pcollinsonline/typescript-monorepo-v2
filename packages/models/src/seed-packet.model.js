/**
 * Plant and Seed Packet Data Model
 *
 * This file defines the complete data structure for representing plants, seeds, and their
 * characteristics for garden planning and plant placement optimization.
 *
 * Key Concepts for Non-Gardeners:
 * - Annual: Lives one growing season (e.g., tomatoes, lettuce)
 * - Perennial: Lives multiple years (e.g., fruit trees, asparagus)
 * - Companion Planting: Some plants grow better together, others inhibit each other
 * - Succession Planting: Planting the same crop multiple times for continuous harvest
 * - Hardiness Zone: Geographic regions based on average minimum winter temperatures
 */
// ============================================================================
// MEASUREMENT UNITS
// ============================================================================
var TimeUnit;
(function (TimeUnit) {
    TimeUnit["days"] = "days";
    TimeUnit["hours"] = "hours";
    TimeUnit["minutes"] = "minutes";
    TimeUnit["seconds"] = "seconds";
})(TimeUnit || (TimeUnit = {}));
var TemperatureUnit;
(function (TemperatureUnit) {
    TemperatureUnit["fahrenheit"] = "fahrenheit";
    TemperatureUnit["celsius"] = "celsius";
})(TemperatureUnit || (TemperatureUnit = {}));
// ============================================================================
// PLANT CHARACTERISTICS
// ============================================================================
/**
 * Plant lifespan determines how long a plant lives and when it reproduces
 */
var PlantLifespan;
(function (PlantLifespan) {
    PlantLifespan["annual"] = "annual";
    PlantLifespan["biennial"] = "biennial";
    PlantLifespan["perennial"] = "perennial";
})(PlantLifespan || (PlantLifespan = {}));
/**
 * Storage structures are specialized plant parts that store energy/nutrients.
 * These affect how plants are propagated and planted.
 */
var PlantStorageStructure;
(function (PlantStorageStructure) {
    PlantStorageStructure["bulb"] = "bulb";
    PlantStorageStructure["tuber"] = "tuber";
    PlantStorageStructure["rhizome"] = "rhizome";
    PlantStorageStructure["corm"] = "corm";
    PlantStorageStructure["crown"] = "crown";
    PlantStorageStructure["roots"] = "roots";
})(PlantStorageStructure || (PlantStorageStructure = {}));
/**
 * How plants are typically reproduced/started
 */
var PlantPropagationMethod;
(function (PlantPropagationMethod) {
    PlantPropagationMethod["seed"] = "seed";
    PlantPropagationMethod["vegetative"] = "vegetative";
    PlantPropagationMethod["grafted"] = "grafted";
})(PlantPropagationMethod || (PlantPropagationMethod = {}));
/**
 * Physical growth patterns that affect garden layout and support needs
 */
var PlantGrowthHabit;
(function (PlantGrowthHabit) {
    PlantGrowthHabit["bush"] = "bush";
    PlantGrowthHabit["vine"] = "vine";
    PlantGrowthHabit["tree"] = "tree";
    PlantGrowthHabit["groundcover"] = "groundcover";
    PlantGrowthHabit["upright"] = "upright";
    PlantGrowthHabit["rosette"] = "rosette";
    PlantGrowthHabit["climbing"] = "climbing";
    PlantGrowthHabit["trailing"] = "trailing";
})(PlantGrowthHabit || (PlantGrowthHabit = {}));
/**
 * How quickly plants reach maturity - affects garden planning timelines
 */
var PlantGrowthRate;
(function (PlantGrowthRate) {
    PlantGrowthRate["slow"] = "slow";
    PlantGrowthRate["moderate"] = "moderate";
    PlantGrowthRate["fast"] = "fast";
})(PlantGrowthRate || (PlantGrowthRate = {}));
/**
 * Plant family names used for companion planting relationships.
 * These represent common groupings that gardeners use when planning
 * which plants grow well together or should be kept apart.
 */
var PlantFamily;
(function (PlantFamily) {
    PlantFamily["buttercups"] = "buttercups";
    PlantFamily["irises"] = "irises";
    PlantFamily["begonias"] = "begonias";
    PlantFamily["arums"] = "arums";
    PlantFamily["cannas"] = "cannas";
    PlantFamily["ranunculuses"] = "ranunculuses";
    PlantFamily["daisies"] = "daisies";
    PlantFamily["peonies"] = "peonies";
    PlantFamily["snapdragons"] = "snapdragons";
    PlantFamily["geraniums"] = "geraniums";
    PlantFamily["grasses"] = "grasses";
    // Vegetables
    PlantFamily["tomatoes"] = "tomatoes";
    PlantFamily["peppers"] = "peppers";
    PlantFamily["beans"] = "beans";
    PlantFamily["peas"] = "peas";
    PlantFamily["corn"] = "corn";
    PlantFamily["squash"] = "squash";
    PlantFamily["pumpkins"] = "pumpkins";
    PlantFamily["cucumbers"] = "cucumbers";
    PlantFamily["carrots"] = "carrots";
    PlantFamily["onions"] = "onions";
    PlantFamily["garlic"] = "garlic";
    PlantFamily["shallots"] = "shallots";
    PlantFamily["leeks"] = "leeks";
    PlantFamily["lettuce"] = "lettuce";
    PlantFamily["spinach"] = "spinach";
    PlantFamily["radishes"] = "radishes";
    PlantFamily["beets"] = "beets";
    PlantFamily["potatoes"] = "potatoes";
    PlantFamily["sweetPotatoes"] = "sweet potatoes";
    PlantFamily["turnips"] = "turnips";
    PlantFamily["rutabagas"] = "rutabagas";
    // Brassicas (cabbage family)
    PlantFamily["brassicas"] = "brassicas";
    PlantFamily["cabbage"] = "cabbage";
    PlantFamily["broccoli"] = "broccoli";
    PlantFamily["cauliflower"] = "cauliflower";
    PlantFamily["kale"] = "kale";
    PlantFamily["kohlrabi"] = "kohlrabi";
    PlantFamily["mustard"] = "mustard";
    PlantFamily["arugula"] = "arugula";
    // Nightshades (Solanaceae)
    PlantFamily["nightshades"] = "nightshades";
    PlantFamily["eggplant"] = "eggplant";
    // Cucurbits (squash family)
    PlantFamily["cucurbits"] = "cucurbits";
    PlantFamily["watermelons"] = "watermelons";
    PlantFamily["cantaloupes"] = "cantaloupes";
    // Alliums (onion family)
    PlantFamily["alliums"] = "alliums";
    // Legumes (nitrogen fixers)
    PlantFamily["legumes"] = "legumes";
    // Herbs and aromatics
    PlantFamily["basil"] = "basil";
    PlantFamily["parsley"] = "parsley";
    PlantFamily["chives"] = "chives";
    PlantFamily["dill"] = "dill";
    PlantFamily["sage"] = "sage";
    PlantFamily["oregano"] = "oregano";
    PlantFamily["rosemary"] = "rosemary";
    PlantFamily["thyme"] = "thyme";
    PlantFamily["cilantro"] = "cilantro";
    PlantFamily["mint"] = "mint";
    PlantFamily["lavender"] = "lavender";
    PlantFamily["aromaticHerbs"] = "aromatic herbs";
    // Flowers and beneficial plants
    PlantFamily["marigolds"] = "marigolds";
    PlantFamily["nasturtiums"] = "nasturtiums";
    PlantFamily["sunflowers"] = "sunflowers";
    PlantFamily["roses"] = "roses";
    PlantFamily["calendula"] = "calendula";
    PlantFamily["cosmos"] = "cosmos";
    PlantFamily["zinnias"] = "zinnias";
    // Grains and grasses
    PlantFamily["grains"] = "grains";
    PlantFamily["wheat"] = "wheat";
    PlantFamily["oats"] = "oats";
    // Fruit trees and berries
    PlantFamily["apples"] = "apples";
    PlantFamily["cherries"] = "cherries";
    PlantFamily["apricots"] = "apricots";
    PlantFamily["figs"] = "figs";
    PlantFamily["berries"] = "berries";
    PlantFamily["strawberries"] = "strawberries";
    PlantFamily["blueberries"] = "blueberries";
    PlantFamily["raspberries"] = "raspberries";
    PlantFamily["blackberries"] = "blackberries";
    // Other important plants
    PlantFamily["fennel"] = "fennel";
    PlantFamily["asparagus"] = "asparagus";
    PlantFamily["parsnips"] = "parsnips";
    PlantFamily["melons"] = "melons";
    PlantFamily["walnutTrees"] = "walnut trees";
    PlantFamily["poleBeans"] = "pole beans";
    PlantFamily["celery"] = "celery";
    PlantFamily["okra"] = "okra";
    PlantFamily["artichokes"] = "artichokes";
    PlantFamily["rhubarb"] = "rhubarb";
    // Cover crops and green manures
    PlantFamily["clover"] = "clover";
    PlantFamily["buckwheat"] = "buckwheat";
    // Special values
    PlantFamily["noneKnown"] = "none known";
})(PlantFamily || (PlantFamily = {}));
/**
 * Physical support structures needed for healthy growth
 */
var SupportNeeds;
(function (SupportNeeds) {
    SupportNeeds["none"] = "none";
    SupportNeeds["stakes"] = "stakes";
    SupportNeeds["trellis"] = "trellis";
    SupportNeeds["cage"] = "cage";
    SupportNeeds["arbor"] = "arbor";
    SupportNeeds["fence"] = "fence";
})(SupportNeeds || (SupportNeeds = {}));
// ============================================================================
// ENVIRONMENTAL PREFERENCES
// ============================================================================
/**
 * Light requirements - critical for photosynthesis and plant health
 */
var LightPreference;
(function (LightPreference) {
    LightPreference["fullSun"] = "full-sun";
    LightPreference["partialSun"] = "partial-sun";
    LightPreference["shade"] = "shade";
})(LightPreference || (LightPreference = {}));
/**
 * Water needs affect irrigation planning and plant grouping
 */
var WaterNeeds;
(function (WaterNeeds) {
    WaterNeeds["low"] = "low";
    WaterNeeds["moderate"] = "moderate";
    WaterNeeds["high"] = "high";
    WaterNeeds["consistent"] = "consistent";
})(WaterNeeds || (WaterNeeds = {}));
/**
 * Soil texture affects drainage, nutrient retention, and root penetration
 */
var SoilTexture;
(function (SoilTexture) {
    SoilTexture["sandy"] = "sandy";
    SoilTexture["silt"] = "silt";
    SoilTexture["clay"] = "clay";
    SoilTexture["loamy"] = "loamy";
    SoilTexture["rocky"] = "rocky";
})(SoilTexture || (SoilTexture = {}));
/**
 * How quickly water moves through soil - affects plant health and watering
 */
var DrainagePreference;
(function (DrainagePreference) {
    DrainagePreference["wellDraining"] = "well-draining";
    DrainagePreference["moistureRetentive"] = "moisture-retentive";
    DrainagePreference["wet"] = "wet";
    DrainagePreference["dry"] = "dry";
})(DrainagePreference || (DrainagePreference = {}));
/**
 * Soil acidity/alkalinity affects nutrient availability to plants
 * pH scale: 0-14, where 7 is neutral, <7 is acidic, >7 is alkaline
 */
var PhPreference;
(function (PhPreference) {
    PhPreference["acidic"] = "acidic";
    PhPreference["neutral"] = "neutral";
    PhPreference["alkaline"] = "alkaline";
    PhPreference["adaptable"] = "adaptable";
})(PhPreference || (PhPreference = {}));
/**
 * Organic matter content affects soil fertility and structure
 */
var OrganicMatterPreference;
(function (OrganicMatterPreference) {
    OrganicMatterPreference["low"] = "low";
    OrganicMatterPreference["moderate"] = "moderate";
    OrganicMatterPreference["high"] = "high";
    OrganicMatterPreference["veryHigh"] = "very-high";
})(OrganicMatterPreference || (OrganicMatterPreference = {}));
/**
 * Nutrient requirements affect fertilization and companion planting
 */
var NutrientNeeds;
(function (NutrientNeeds) {
    NutrientNeeds["light"] = "light";
    NutrientNeeds["moderate"] = "moderate";
    NutrientNeeds["heavy"] = "heavy";
})(NutrientNeeds || (NutrientNeeds = {}));
/**
 * Root depth affects water/nutrient competition and companion planting
 */
var RootDepth;
(function (RootDepth) {
    RootDepth["shallow"] = "shallow";
    RootDepth["medium"] = "medium";
    RootDepth["deep"] = "deep";
})(RootDepth || (RootDepth = {}));
/**
 * How aggressively plants compete for resources - affects spacing
 */
var CompetitiveNature;
(function (CompetitiveNature) {
    CompetitiveNature["aggressive"] = "aggressive";
    CompetitiveNature["moderate"] = "moderate";
    CompetitiveNature["gentle"] = "gentle";
})(CompetitiveNature || (CompetitiveNature = {}));
// ============================================================================
// TIMING AND SEASONS
// ============================================================================
/**
 * Planting seasons based on temperature and frost patterns
 */
var PlantingSeason;
(function (PlantingSeason) {
    PlantingSeason["earlySpring"] = "early-spring";
    PlantingSeason["spring"] = "spring";
    PlantingSeason["lateSpring"] = "late-spring";
    PlantingSeason["summer"] = "summer";
    PlantingSeason["fall"] = "fall";
    PlantingSeason["winter"] = "winter";
})(PlantingSeason || (PlantingSeason = {}));
/**
 * How plants are started in the garden
 */
var PlantingMethod;
(function (PlantingMethod) {
    PlantingMethod["directSow"] = "direct-sow";
    PlantingMethod["transplant"] = "transplant";
    PlantingMethod["both"] = "both";
})(PlantingMethod || (PlantingMethod = {}));
// ============================================================================
// HARVEST AND PRODUCTION
// ============================================================================
/**
 * How plants are harvested affects garden planning and succession planting
 */
var HarvestMethod;
(function (HarvestMethod) {
    HarvestMethod["cutAndComeAgain"] = "cut-and-come-again";
    HarvestMethod["singleHarvest"] = "single-harvest";
    HarvestMethod["continuous"] = "continuous";
    HarvestMethod["periodic"] = "periodic";
})(HarvestMethod || (HarvestMethod = {}));
/**
 * Which parts of the plant are edible
 */
var EdiblePart;
(function (EdiblePart) {
    EdiblePart["leaves"] = "leaves";
    EdiblePart["fruit"] = "fruit";
    EdiblePart["root"] = "root";
    EdiblePart["flower"] = "flower";
    EdiblePart["stem"] = "stem";
    EdiblePart["seed"] = "seed";
})(EdiblePart || (EdiblePart = {}));
/**
 * Primary purpose/function of plants in the garden ecosystem
 */
var PlantFunction;
(function (PlantFunction) {
    PlantFunction["food"] = "food";
    PlantFunction["pollinator"] = "pollinator";
    PlantFunction["pestRepellent"] = "pest-repellent";
    PlantFunction["nitrogenFixer"] = "nitrogen-fixer";
    PlantFunction["groundCover"] = "ground-cover";
    PlantFunction["windbreak"] = "windbreak";
    PlantFunction["ornamental"] = "ornamental";
})(PlantFunction || (PlantFunction = {}));
// ============================================================================
// SEED SPECIFIC INFORMATION
// ============================================================================
/**
 * Special treatments some seeds need before planting to germinate properly
 */
var SeedTreatment;
(function (SeedTreatment) {
    SeedTreatment["scarification"] = "scarification";
    SeedTreatment["stratification"] = "stratification";
    SeedTreatment["soaking"] = "soaking";
})(SeedTreatment || (SeedTreatment = {}));
// ============================================================================
// SAFETY AND TOXICITY
// ============================================================================
/**
 * Toxicity levels for safety planning around children, pets, and livestock
 */
var ToxicityLevel;
(function (ToxicityLevel) {
    ToxicityLevel["safe"] = "safe";
    ToxicityLevel["mildlyToxic"] = "mildly-toxic";
    ToxicityLevel["moderatelyToxic"] = "moderately-toxic";
    ToxicityLevel["highlyToxic"] = "highly-toxic";
    ToxicityLevel["unknown"] = "unknown";
})(ToxicityLevel || (ToxicityLevel = {}));
/**
 * Which parts of the plant may be toxic (important for plants with mixed safety)
 */
var PlantPart;
(function (PlantPart) {
    PlantPart["wholePlant"] = "whole-plant";
    PlantPart["leaves"] = "leaves";
    PlantPart["stems"] = "stems";
    PlantPart["roots"] = "roots";
    PlantPart["flowers"] = "flowers";
    PlantPart["fruits"] = "fruits";
    PlantPart["seeds"] = "seeds";
    PlantPart["sap"] = "sap";
    PlantPart["bark"] = "bark";
    PlantPart["greenParts"] = "green-parts";
})(PlantPart || (PlantPart = {}));
export {};
