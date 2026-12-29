
import { FoodInfoServiceMethod } from "../service_methods/food_info_service_method.js";
import { FoodInfoCalculatedServiceMethod } from "../service_methods/food_info_calculated_service_method.js";
import { CombinedAppServiceMethods } from "../service_methods/combined/combined_service_methods.js";
import { CollectionName } from "../key_words/collection_name.js";

const foodInfoService = new FoodInfoServiceMethod();
const foodInfoCalculatedService = new FoodInfoCalculatedServiceMethod();
const combinedAppServiceMethods = new CombinedAppServiceMethods();

async function runCleaner() {
  console.log("\n========================================");
  console.log("🚀 Starting data cleaning test...");
  console.log("========================================\n");

  try {
    // =====================================================
    // 1. FETCH REQUIRED DATA
    // =====================================================
console.log("📥 Fetching FoodInfo data...");

const foodInfoTemp = await foodInfoService.getFoodInfoTempDetail();

if (!foodInfoTemp || foodInfoTemp.length === 0) {
  throw new Error("FoodInfo data is empty or could not be retrieved.");
}

// console.log("✅ FoodInfo data retrieved:", foodInfoTemp.toMap());

console.log("\n📥 Fetching CombinedApp data...");

const combinedAppData = await combinedAppServiceMethods.read(
  CollectionName.user,
);

if (!combinedAppData) {
  throw new Error("CombinedApp data is empty or could not be retrieved.");
}

console.log("✅ CombinedApp data retrieved successfully.");
    // =====================================================
    // 2. TEST INDIVIDUAL CLEANING FUNCTIONS
    // =====================================================

    // ---------------- FOOD ----------------

    // 1. Food Cart
    
    // console.log("\n🧪 Testing cleanFoodCartData...");
    // const result = await foodInfoCalculatedService.cleanFoodCartData(
    //   foodInfoTemp,
    //   combinedAppData,
    // );
    // console.log("Result:", result);
    

    // 2. Food Favorite
    
    // console.log("\n🧪 Testing cleanFoodFavData...");
    // const result = await foodInfoCalculatedService.cleanFoodFavData(
    //   foodInfoTemp,
    //   combinedAppData,
    // );
    // console.log("Result:", result);
    

    // 3. Food Liked
    
    // console.log("\n🧪 Testing cleanFoodLikedData...");
    // const result = await foodInfoCalculatedService.cleanFoodLikedData(
    //   foodInfoTemp,
    //   combinedAppData,
    // );
    // console.log("Result:", result);
    

    // 4. Food Sale
    
    // console.log("\n🧪 Testing cleanFoodSaleData...");
    // const result = await foodInfoCalculatedService.cleanFoodSaleData(
    //   foodInfoTemp,
    //   combinedAppData,
    // );
    // console.log("Result:", result);
    

    // 5. Food UnCart
    
    // console.log("\n🧪 Testing cleanFoodUnCartData...");
    // const result = await foodInfoCalculatedService.cleanFoodUnCartData(
    //   foodInfoTemp,
    //   combinedAppData,
    // );
    // console.log("Result:", result);
    

    // 6. Food UnFavorite
    
    // console.log("\n🧪 Testing cleanFoodUnFavData...");
    // const result = await foodInfoCalculatedService.cleanFoodUnFavData(
    //   foodInfoTemp,
    //   combinedAppData,
    // );
    // console.log("Result:", result);
    

    // 7. Food UnLiked
    
    // console.log("\n🧪 Testing cleanFoodUnLikedData...");
    // const result = await foodInfoCalculatedService.cleanFoodUnLikedData(
    //   foodInfoTemp,
    //   combinedAppData,
    // );
    // console.log("Result:", result);
    

    // 8. Food View
    
    // console.log("\n🧪 Testing cleanFoodViewData...");
    // const result = await foodInfoCalculatedService.cleanFoodViewData(
    //   foodInfoTemp,
    //   combinedAppData,
    // );
    // console.log("Result:", result);
    

    // ---------------- RESTAURANT ----------------

    // 9. Restaurant Favorite
    
    // console.log("\n🧪 Testing cleanResFavData...");
    // const result = await foodInfoCalculatedService.cleanResFavData(
    //   foodInfoTemp,
    //   combinedAppData,
    // );
    // console.log("Result:", result);
    

    // 10. Restaurant UnFavorite
    
    // console.log("\n🧪 Testing cleanResUnFavData...");
    // const result = await foodInfoCalculatedService.cleanResUnFavData(
    //   foodInfoTemp,
    //   combinedAppData,
    // );
    // console.log("Result:", result);


    // 11. Restaurant View
   
    // console.log("\n🧪 Testing cleanResViewData...");
    // const result = await foodInfoCalculatedService.cleanResViewData(
    //   foodInfoTemp,
    //   combinedAppData,
    // );
    // console.log("Result:", result);
   

    // 12. Restaurant Cancel
    
    // console.log("\n🧪 Testing cleanResCancelData...");
    // const result = await foodInfoCalculatedService.cleanResCancelData(
    //   foodInfoTemp,
    //   combinedAppData,
    // );
    // console.log("Result:", result);
    

    // =====================================================
    // 3. TEST ALL CLEANING FUNCTIONS
    // =====================================================

    /*
    console.log("\n🧹 Testing cleanAllData...");

    const result = await foodInfoCalculatedService.cleanAllData(
      foodInfoTemp,
      combinedAppData,
    );

    console.log("Result:", result);
    */

    console.log("\n========================================");
    console.log("🎉 Cleaning test finished.");
    console.log("========================================\n");

  } catch (err) {
    console.error("\n❌ Cleaning test failed!");
    console.error("📌 Error:", err);
    console.error("📌 Message:", err?.message);
    console.error("📌 Stack:", err?.stack);

    process.exitCode = 1;
  }
}

runCleaner();
