import foodModel from "../models/foodModel.js";

const initialFoods = [
    { name: "MHP Pista Paradise", image: "1744516470169-food_1.png", price: 110, description: "Your sweet escape, topped with pistachio magic.", category: "MHP Specials" },
    { name: "Campus Saver Pack", image: "1744518174496-food_2.png", price: 199, description: "Pocket-friendly, hunger-satisfying—exclusive student deal awaits!", category: "MHP Specials" },
    { name: "Canteen Chill Pack", image: "1744518217866-food_3.png", price: 249, description: "Good grades? Bad grades? Doesn't matter—ice cream's always the answer!", category: "MHP Specials" },
    { name: "MHP Birthday Bliss", image: "1744518251433-food_4.png", price: 299, description: "Turn every birthday into a campus celebration—custom cakes made for student life!", category: "MHP Specials" },
    { name: "Hyderabadi Biryani", image: "1744518292793-food_5.png", price: 180, description: "Quick, spicy, and budget-friendly—because students deserve the best bites!", category: "Biryani Kingdom" },
    { name: "MHP Mutton Majesty", image: "1744518324107-food_6.png", price: 350, description: "Student wallet-friendly, but tastes like luxury—Mutton Dum Biryani that hits all the right spots!", category: "Biryani Kingdom" },
    { name: "Golden Prawns Biryani", image: "1744518357567-food_7.png", price: 320, description: "The star of every meal—our prawns biryani steals the show!", category: "Biryani Kingdom" },
    { name: "Tandoori Biryani", image: "1744518401251-food_8.png", price: 270, description: "Grilled to perfection, layered with love—experience the magic of Tandoori Biryani!", category: "Biryani Kingdom" },
    { name: "Kodi Kura Bliss", image: "1744518462814-food_9.png", price: 199, description: "Andhra-style spice, served with love and heat—Kodi Kura magic!", category: "Flavours of South" },
    { name: "Rava Idli", image: "1744518485066-food_10.png", price: 30, description: "Soft idli, spicy chutney... manchi jodi kada!", category: "Flavours of South" },
    { name: "Masala Dosa", image: "1744518513399-food_11.png", price: 20, description: "Golden, crispy Masala Dosa with spicy potato filling – a South Indian classic!", category: "Flavours of South" },
    { name: "Aloo Poori", image: "1744518542637-food_12.png", price: 25, description: "Hot, crispy Pooris—because you deserve the best!", category: "Flavours of South" },
    { name: "Chiken Nuggets", image: "1744519617716-food_13.png", price: 150, description: "Crispy, golden nuggets seasoned with KFC-style bold spices.", category: "Signature Starters" },
    { name: "Chicken 65", image: "1744519650031-food_14.png", price: 250, description: "Crispy perfection, bold spices—Chicken 65 made to satisfy!", category: "Signature Starters" },
    { name: "Chicken Kebabs", image: "1744519689470-food_15.png", price: 149, description: "Flame-grilled perfection—spicy, juicy kebabs on every stick!", category: "Signature Starters" },
    { name: "Paneer Tikka", image: "1744519717843-food_16.png", price: 99, description: "Marinated in rich spices and perfectly grilled for a flavorful, mouthwatering experience", category: "Signature Starters" },
    { name: "Burger", image: "1744519769533-food_17.png", price: 110, description: "Stacked high with flavor—each bite brings juicy satisfaction and unforgettable, mouthwatering goodness!", category: "Fast-Food Express" },
    { name: "French Fries", image: "1744519805374-food_18.png", price: 50, description: "Crispy outside, fluffy inside – the perfect fries to satisfy your cravings!", category: "Fast-Food Express" },
    { name: "Noodles", image: "1744520008470-food_19.png", price: 70, description: "Saucy, spicy, and oh-so-satisfying – noodles that never disappoint", category: "Fast-Food Express" },
    { name: "Pizza", image: "1744520040709-food_20.png", price: 80, description: "Crispy crust, gooey cheese, and toppings galore – pizza perfection on every slice!", category: "Fast-Food Express" },
    { name: "Coco-cola", image: "1744520088439-food_21.png", price: 60, description: "Chilled, fizzy, and refreshing – the classic Coca-Cola that pairs perfectly with every meal. Pop open happiness!", category: "Zero Proof Bar" },
    { name: "Ocean Breeze", image: "1744520116465-food_22.png", price: 70, description: "Dive into the cool, tropical flavors of our vibrant blue mocktail!", category: "Zero Proof Bar" },
    { name: "Tangy Orange Juice", image: "1744520145254-food_23.png", price: 50, description: "Start your day bright with our 100% natural, freshly squeezed orange juice!", category: "Zero Proof Bar" },
    { name: "KitKat Shake", image: "1744520169785-food_24.png", price: 90, description: "Creamy, chocolatey, and packed with crunchy KitKat goodness – a treat you can't resist!", category: "Zero Proof Bar" },
    { name: "Cone Ice Cream", image: "1744520267827-food_25.png", price: 40, description: "A timeless favorite – creamy ice cream served on a crispy cone, perfect for any moment.", category: "Ice Cream Cart" },
    { name: "Strawberry Cup", image: "1744520295782-food_26.png", price: 80, description: "Sweet and refreshing – creamy strawberry ice cream in a convenient cup.", category: "Ice Cream Cart" },
    { name: "Dark Chocolate Bar", image: "1744520320235-food_27.png", price: 70, description: "Rich, smooth, and indulgent – a dark chocolate treat for true chocolate lovers", category: "Ice Cream Cart" },
    { name: "Ice Cream Scoops", image: "1744520343641-food_28.png", price: 80, description: "Choose your favorite flavors – a box full of creamy scoops to enjoy or share", category: "Ice Cream Cart" },
    { name: "Red Velvet", image: "1744520633235-food_29.png", price: 143, description: "Looking for the perfect way to say 'I love you? Our Red Velvet Cake is the perfect choice!", category: "The Cake Co." },
    { name: "Black Forest", image: "1744520658240-food_30.png", price: 99, description: "Calling all chocolate lovers! Our Ultimate German Chocolate Cake is a dream come true", category: "The Cake Co." },
    { name: "Plain cake", image: "1744520682572-food_31.png", price: 30, description: "This cake is proof that sometimes less is more. Perfect with tea, coffee, or just by itself!", category: "The Cake Co." },
    { name: "Cup cake", image: "1744520711416-food_32.png", price: 50, description: "Cupcakes: because sometimes you just need a little cake in your life!", category: "The Cake Co." }
];

export const seedFoodsIfEmpty = async () => {
    try {
        const count = await foodModel.countDocuments();
        if (count === 0) {
            await foodModel.insertMany(initialFoods);
            console.log(`Seeded ${initialFoods.length} menu items`);
        }
    } catch (error) {
        console.error("Food seed error:", error.message);
    }
};
