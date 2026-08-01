const express = require('express');
const app = express();

const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

app.use(express.json());


const PORT = 8000;

app.listen(PORT, () => {
    console.log("Server is live at", PORT);
});

app.get("/", (req, res) => {
    //Data from front-end
    //DB logic
    //Data to front-end
    res.send("Hello")
})

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

//GET ALL RESTAURANTS:
app.get("/showall", async (req, res) => {
    //Data from front-end
    //DB logic
    const restaurant = await prisma.restaurants.findMany();

    //Data to front-end
    res.json({ message: "Restaurant Data", data: restaurant }); // Json convert into key value pair
});

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

//GET BY ID:
app.get("/restaurants/:res_id", async (req, res) => {
    try {
        //Data from front-end
        const { res_id } = req.params;

        //DB logic
        const res_data_by_id = await prisma.restaurants.findUnique({
            where: { restaurant_id: res_id }
        });
        //Data to front-end
        res.status(200).json({ message: "Data fetched successfully", data: res_data_by_id })
    }
    catch (err) {
        res.status(500).json({ message: "INTERNAL SERVER ERROR", error: err.message });
    }
});

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

//INSERT A NEW RESTAURANT:

app.post("/new_restaurant", async (req, res) => {
    try {
        // Data from front-end
        const new_data = req.body;

        //DB Logic
        const add_new = await prisma.restaurants.create({
            data: new_data
        });
        // Data to frontend
        res.status(200).json({ message: "Restaurant added successfully", data: add_new });

    }
    catch (err) {
        res.status(500).json({ message: "INTERNAL SERVER ERROR", error: err.message })

    }
});

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

//UPDATE RESTAURANT: using 'id' from Params , 'data to be updated' from Body

app.put("/update/:res_id", async (req, res) => {
    try {
        //Data from front-end
        const { res_id } = req.params;
        const new_data = req.body;

        // DB Logic
        await prisma.restaurants.update({
            data: { location: new_data.location },
            where: { restaurant_id: res_id }
        })
        // Data to frontend
        res.status(201).json({ message: "Update done" })
    }
    catch (err) {
        res.status(500).json({ message: "INTERNAL SERVER ERROR", error: err.message });
    }
});

//////////////////////////////////////////////////////////////////////////////////////////////

//DELETE RESTAURANT:
app.delete("/delete/:res_id", async (req, res) => {
    try {
        // Data from frontend
        const { res_id } = req.params;

        // DB logic
        await prisma.restaurants.delete({
            where: { restaurant_id: res_id }
        });
        // Data to frontend
        res.status(201).json({ message: "Deleted" });

    } catch (err) {
        res.status(500).json({ message: "INTERNAL SERVER ERROR", error: err.message });

    }
})