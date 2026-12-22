
const express = require("express");
const path = require("path");
require("dotenv").config();

const app = express();
const cors = require("cors");
const PORT = process.env.PORT || 3001;

app.use(express.json());
app.use(express.static(__dirname));
app.use(cors({
    origin: [
        "https://subtle-bublanina-e2c1a9.netlify.app",
        "http://127.0.0.1:5500",
        "http://localhost:5500"
    ]
}));


app.get("/health", (req, res) => {
    res.send("Smart Agriculture Chatbot Server is Running!");
});

// FARMING KNOWLEDGE DATABASE
const farmingAnswers = [

    {
        words: ["soil health", "healthy soil"],
        answer: `SOIL HEALTH

Soil health means the ability of soil to support healthy plant growth and maintain its natural functions.

Importance of soil health:
1. Nutrients: Provides essential nutrients such as nitrogen, phosphorus and potassium.
2. Water retention: Holds water that plant roots need.
3. Organic matter: Improves soil fertility and structure.
4. Microorganisms: Beneficial bacteria and fungi support healthy soil.
5. Root growth: Good soil structure helps roots grow and absorb nutrients.

How to improve soil health:
- Add compost and well-decomposed organic manure.
- Practise crop rotation.
- Test soil regularly.
- Avoid excessive fertilizer use.
- Prevent soil erosion.
- Use water efficiently.

Conclusion: Healthy soil is the foundation of successful agriculture.`
    },

    {
        words: ["crop growth", "improve crop", "plant growth"],
        answer: `HOW TO IMPROVE CROP GROWTH

Healthy crop growth depends on proper soil, water, nutrients and crop management.

Important practices:
1. Select good-quality seeds suitable for your region.
2. Prepare the soil properly before sowing.
3. Provide balanced nutrients according to soil-test recommendations.
4. Maintain suitable soil moisture.
5. Remove weeds regularly.
6. Monitor crops for pests and diseases.
7. Follow suitable crop rotation practices.

Conclusion: Good farming practices help improve crop growth and productivity.`
    },

    {
        words: ["drip irrigation", "irrigation"],
        answer: `IRRIGATION IN AGRICULTURE

Irrigation means supplying water to crops when rainfall is insufficient.

Drip irrigation:
- Supplies water slowly near plant roots.
- Uses pipes and small emitters.
- Can reduce water wastage.
- Helps maintain suitable soil moisture.
- Can be useful for vegetables, orchards and other crops.

Other irrigation methods include sprinkler and surface irrigation.

Farmers should choose a method based on crop requirements, soil type and water availability.`
    },

    {
        words: ["pest management", "pests", "insects"],
        answer: `PEST MANAGEMENT

Pests can damage crops and reduce agricultural production.

Integrated Pest Management (IPM) includes:
1. Regularly inspect crops.
2. Identify the pest correctly.
3. Remove heavily affected plant parts when appropriate.
4. Practise crop rotation.
5. Encourage beneficial insects.
6. Maintain field cleanliness.
7. Use approved pest-control treatments only when necessary and according to their labels.

Conclusion: Regular monitoring and early identification help farmers manage crop pests responsibly.`
    },

    {
        words: ["rice", "paddy"],
        answer: `RICE FARMING

Rice is an important food crop grown in many parts of India.

Soil: Fertile clayey and loamy soils are commonly suitable.
Climate: Warm and humid conditions support rice growth.
Water: Requires careful water management.
Seeds: Select healthy varieties suitable for your region.

Farming tips:
- Prepare the field properly.
- Use quality seeds.
- Manage weeds.
- Monitor pests and diseases.
- Apply nutrients according to soil-test recommendations.

Conclusion: Proper water and nutrient management support healthy rice production.`
    },

    {
        words: ["wheat"],
        answer: `WHEAT FARMING

Wheat is an important cereal crop.

Soil: Well-drained loamy soil is commonly suitable.
Climate: Generally grows well in cool conditions.
Water: Needs timely irrigation, especially during important growth stages.

Farming tips:
- Select suitable certified seeds.
- Prepare the field properly.
- Maintain suitable soil moisture.
- Control weeds.
- Monitor crop diseases.
- Apply balanced nutrients based on soil testing.

Conclusion: Timely crop management helps support healthy wheat growth.`
    },

    {
        words: ["maize", "corn"],
        answer: `MAIZE FARMING

Maize is used as food, animal feed and an industrial raw material.

Soil: Well-drained fertile soil is suitable.
Climate: Warm conditions and good sunlight support growth.
Water: Needs adequate moisture, especially during flowering and grain formation.

Farming tips:
- Use quality seeds.
- Maintain suitable plant spacing.
- Control weeds.
- Provide balanced nutrients.
- Monitor for insects and diseases.

Conclusion: Good seed selection and water management support maize production.`
    },

    {
        words: ["cotton"],
        answer: `COTTON FARMING

Cotton is an important fibre crop.

Soil: Well-drained black and other suitable soils can support cotton.
Climate: Warm conditions and sunlight are important.
Water: Avoid waterlogging and manage irrigation carefully.

Farming tips:
- Select suitable varieties.
- Use healthy seeds.
- Monitor insect pests regularly.
- Practise crop rotation where suitable.
- Follow local agricultural recommendations for nutrients and pest management.

Conclusion: Proper crop monitoring helps maintain healthy cotton plants.`
    },

    {
        words: ["sugarcane"],
        answer: `SUGARCANE FARMING

Sugarcane is a long-duration commercial crop used mainly for sugar production.

Soil: Fertile, well-drained loamy soil is commonly suitable.
Climate: Warm conditions support growth.
Water: Requires adequate water throughout its growing period.

Farming tips:
- Select healthy planting material.
- Prepare the field properly.
- Maintain suitable soil moisture.
- Use mulching where appropriate.
- Monitor pests and diseases.
- Apply nutrients based on soil testing.

Conclusion: Good water and nutrient management support sugarcane growth.`
    },

    {
        words: ["groundnut", "peanut"],
        answer: `GROUNDNUT FARMING

Groundnut is an important oilseed and food crop.

Soil: Loose, well-drained sandy loam soil is commonly suitable.
Climate: Warm conditions support growth.
Water: Avoid waterlogging, especially during important growth stages.

Farming tips:
- Select healthy seeds.
- Prepare loose soil.
- Maintain suitable plant spacing.
- Monitor leaf diseases and pests.
- Practise crop rotation.

Conclusion: Well-drained soil is important for healthy groundnut production.`
    },

    {
        words: ["potato"],
        answer: `POTATO FARMING

Potato is an important vegetable and food crop.

Soil: Loose, fertile and well-drained soil is suitable.
Climate: Cool growing conditions generally support production.
Water: Maintain consistent soil moisture without waterlogging.

Farming tips:
- Use healthy certified seed tubers.
- Prepare the soil properly.
- Earth up plants when appropriate.
- Monitor pests and diseases.
- Harvest at the suitable maturity stage.

Conclusion: Good seed quality and soil management support potato production.`
    },

    {
        words: ["tomato"],
        answer: `TOMATO FARMING

Tomato is a widely grown vegetable crop.

Soil: Fertile, well-drained soil is suitable.
Climate: Warm conditions and good sunlight support growth.
Water: Regular watering helps maintain soil moisture.

Farming tips:
- Select suitable varieties.
- Use healthy seedlings.
- Provide plant support when needed.
- Avoid waterlogging.
- Monitor common pests and diseases.
- Follow balanced nutrient recommendations.

Conclusion: Proper watering and crop monitoring help produce healthy tomatoes.`
    },

    {
        words: ["chilli", "chili"],
        answer: `CHILLI FARMING

Chilli is an important spice and vegetable crop.

Soil: Fertile, well-drained soil is suitable.
Climate: Warm conditions support growth.
Water: Avoid excessive watering and waterlogging.

Farming tips:
- Select suitable varieties.
- Use healthy seedlings.
- Maintain suitable plant spacing.
- Monitor aphids, thrips and leaf diseases.
- Apply nutrients according to soil-test recommendations.

Conclusion: Regular crop monitoring supports healthy chilli production.`
    },

    {
        words: ["onion"],
        answer: `ONION FARMING

Onion is an important vegetable and commercial crop.

Soil: Loose, fertile and well-drained soil is suitable.
Climate: Mild conditions generally support growth.
Water: Requires careful and regular watering.

Farming tips:
- Select good-quality seeds.
- Prepare the field properly.
- Avoid waterlogging.
- Control weeds.
- Monitor thrips and fungal diseases.
- Harvest at the appropriate maturity stage.

Conclusion: Good soil and water management support healthy onion production.`
    },

    {
        words: ["fertilizer", "fertiliser", "fertilizers", "fertilisers"],
        answer: `FERTILIZERS IN AGRICULTURE

Fertilizers provide essential nutrients required for crop growth.

Major nutrients:
1. Nitrogen: Supports leaf and stem growth.
2. Phosphorus: Supports root development.
3. Potassium: Supports plant health and several growth processes.

Important tips:
- Test soil before selecting fertilizers.
- Choose fertilizers according to crop requirements.
- Follow recommended quantities.
- Avoid excessive fertilizer application.
- Store fertilizers safely.

Conclusion: Balanced fertilizer use helps maintain crop growth and soil health.`
    },

    {
        words: ["compost", "organic manure"],
        answer: `COMPOST AND ORGANIC MANURE

Compost is decomposed organic material made from suitable plant and other biodegradable waste.

Benefits:
1. Adds organic matter to soil.
2. Helps improve soil structure.
3. Supports beneficial soil organisms.
4. Can improve water retention.
5. Helps recycle organic waste.

How to use compost:
- Use properly decomposed compost.
- Mix it into the soil as recommended.
- Use an amount suitable for the crop and soil.

Conclusion: Compost is a useful part of sustainable soil management.`
    },

    {
        words: ["seeds", "seed selection"],
        answer: `SEED SELECTION

Good-quality seeds are important for successful crop production.

How to select seeds:
1. Choose certified seeds from reliable sources.
2. Select varieties suitable for your region.
3. Check the recommended sowing season.
4. Check seed quality and germination information.
5. Use seeds suitable for local soil and climate.

Conclusion: Selecting suitable seeds helps farmers establish healthy crops.`
    },

    {
        words: ["organic farming"],
        answer: `ORGANIC FARMING

Organic farming is an agricultural approach that focuses on natural processes and responsible resource management.

Common practices:
- Use compost and suitable organic manure.
- Practise crop rotation.
- Use appropriate biological pest management.
- Maintain soil organic matter.
- Conserve water.
- Use permitted inputs according to organic standards.

Conclusion: Organic farming aims to support soil health and sustainable agriculture.`
    },

    {
        words: ["weather", "climate"],
        answer: `WEATHER AND AGRICULTURE

Weather affects sowing, irrigation, crop growth and harvesting.

Farmers should:
1. Check local weather forecasts.
2. Plan sowing according to the season.
3. Avoid unnecessary irrigation before expected rainfall.
4. Protect crops when extreme weather is forecast.
5. Follow local agricultural advisories.

Note: I provide general farming knowledge, not live weather measurements.`
    },

    {
        words: ["crop diseases", "plant diseases", "disease management"],
        answer: `CROP DISEASE MANAGEMENT

Crop diseases can affect plant growth and reduce production.

Management practices:
1. Identify disease symptoms correctly.
2. Use healthy and certified seeds.
3. Select suitable resistant varieties.
4. Maintain proper plant spacing.
5. Avoid excessive watering.
6. Remove infected plant material appropriately.
7. Follow local agricultural advice for disease management.

Conclusion: Early identification and proper crop care help reduce disease problems.`
    },

    {
        words: ["water management", "save water", "water conservation"],
        answer: `WATER MANAGEMENT IN AGRICULTURE

Water management means using available water efficiently for crop production.

Important methods:
1. Use drip irrigation where suitable.
2. Collect and store rainwater.
3. Check soil moisture before irrigation.
4. Repair water leaks.
5. Use mulching to reduce evaporation.
6. Maintain proper drainage.

Conclusion: Efficient water management supports sustainable agriculture.`
    },

    {
        words: ["crop rotation", "rotation of crops"],
        answer: `CROP ROTATION

Crop rotation means growing different crops in sequence on the same field.

Benefits:
1. Helps maintain soil fertility.
2. Can reduce certain pest and disease cycles.
3. Improves soil management.
4. Supports better use of soil nutrients.
5. Helps diversify farm production.

Conclusion: Suitable crop rotation supports long-term soil health.`
    },

    {
        words: ["soil fertility", "fertile soil"],
        answer: `SOIL FERTILITY

Soil fertility is the ability of soil to supply nutrients required by plants.

Ways to maintain fertility:
1. Test soil regularly.
2. Add suitable organic matter.
3. Practise crop rotation.
4. Use balanced fertilizers.
5. Prevent soil erosion.
6. Maintain proper soil moisture.

Conclusion: Maintaining soil fertility supports healthy crop growth.`
    },

    {
        words: ["natural pest control", "biological pest control"],
        answer: `NATURAL PEST CONTROL

Natural pest control uses biological and other suitable methods to manage crop pests.

Methods:
1. Encourage beneficial insects.
2. Practise crop rotation.
3. Remove affected plant parts when appropriate.
4. Monitor crops regularly.
5. Maintain field cleanliness.
6. Use approved biological control methods.

Conclusion: Integrated pest management helps protect crops responsibly.`
    },

    {
        words: ["seed germination", "germination"],
        answer: `SEED GERMINATION

Seed germination is the process through which a seed begins to grow into a new plant.

Requirements:
1. Suitable moisture.
2. Appropriate temperature.
3. Oxygen.
4. Healthy seeds.
5. Suitable growing conditions.

Tips:
- Select good-quality seeds.
- Provide suitable moisture.
- Avoid waterlogging.
- Follow crop-specific sowing recommendations.

Conclusion: Suitable conditions help seeds germinate successfully.`
    },

    {
        words: ["green manure"],
        answer: `GREEN MANURE

Green manure refers to crops grown and incorporated into the soil to improve soil condition.

Benefits:
1. Adds organic matter.
2. Can improve soil structure.
3. Some green manure crops help add nitrogen.
4. Supports soil biological activity.
5. Helps protect soil from erosion.

Conclusion: Green manure is a useful soil improvement practice.`
    },

    {
        words: ["mulching", "mulch"],
        answer: `MULCHING IN AGRICULTURE

Mulching means covering the soil surface with suitable materials.

Benefits:
1. Reduces moisture loss.
2. Helps control weeds.
3. Protects soil from erosion.
4. Can moderate soil temperature.
5. Organic mulch can add organic matter as it decomposes.

Common materials include dry leaves, straw and suitable organic residues.

Conclusion: Mulching supports better soil and water management.`
    },

    {
        words: ["weed management", "weeds", "weed control"],
        answer: `WEED MANAGEMENT

Weeds compete with crops for water, nutrients, sunlight and space.

Management methods:
1. Inspect fields regularly.
2. Remove weeds at suitable growth stages.
3. Use mulching where appropriate.
4. Practise crop rotation.
5. Maintain proper crop spacing.
6. Use approved weed-control methods according to local recommendations.

Conclusion: Timely weed management helps crops grow successfully.`
    },

    {
        words: ["sustainable agriculture", "sustainable farming"],
        answer: `SUSTAINABLE AGRICULTURE

Sustainable agriculture aims to produce food while conserving natural resources.

Important practices:
1. Maintain soil health.
2. Use water efficiently.
3. Practise crop rotation.
4. Reduce unnecessary chemical inputs.
5. Protect biodiversity.
6. Manage agricultural waste responsibly.

Conclusion: Sustainable farming supports long-term agricultural productivity.`
    },

    {
        words: ["farm equipment", "agricultural machinery"],
        answer: `FARM EQUIPMENT

Farm equipment helps farmers perform agricultural activities efficiently.

Common equipment:
1. Tractor: Used for field preparation and transportation.
2. Plough: Used for soil preparation.
3. Seed drill: Helps place seeds in rows.
4. Sprinkler: Used for irrigation.
5. Harvester: Helps with crop harvesting.

Conclusion: Suitable equipment can save time and support farm operations.`
    },

    {
        words: ["harvesting", "crop storage", "grain storage"],
        answer: `HARVESTING AND STORAGE

Harvesting means collecting crops when they reach the appropriate maturity stage.

Important practices:
1. Harvest at the recommended maturity stage.
2. Dry harvested grains properly.
3. Clean and sort produce.
4. Store produce in clean, dry conditions.
5. Protect stored crops from moisture and pests.
6. Inspect stored produce regularly.

Conclusion: Proper harvesting and storage help reduce post-harvest losses.`
    }

];


// Find a suitable farming answer
function getFarmAnswer(question) {
    const q = question.toLowerCase();

    const match = farmingAnswers.find(item =>
        item.words.some(word => q.includes(word))
    );

    if (match) {
        return match.answer;
    }

    return `Thank you for your farming question!

I am your Smart Agriculture Assistant. I can provide general information about:

1. Soil health and soil fertility
2. Crop selection and crop growth
3. Rice, wheat, maize and other crops
4. Irrigation methods and water management
5. Fertilizers and compost
6. Seeds and seed selection
7. Pest management
8. Organic farming
9. Weather and climate effects on agriculture
10. Crop diseases
11. Crop rotation
12. Weed management
13. Harvesting and storage

Please mention the crop name or describe your farming topic so I can provide a more relevant answer.

For specific crop problems, consult your local agriculture officer or agricultural expert.`;
}


// Chat API
app.post("/chat", (req, res) => {
    try {
        const question = req.body.message;

        if (!question || typeof question !== "string" || !question.trim()) {
            return res.status(400).json({
                reply: "Please type a farming question."
            });
        }

        const answer = getFarmAnswer(question);

        return res.json({
            reply: answer
        });

    } catch (error) {
        console.error("Chat error:", error);

        return res.status(500).json({
            reply: "Sorry, something went wrong. Please try again."
        });
    }
});


// Start server
app.listen(PORT, () => {
    console.log(`Smart Agriculture server running at http://localhost:${PORT}`);
});
