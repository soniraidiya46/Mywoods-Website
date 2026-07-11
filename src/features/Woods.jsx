import { useState, useEffect } from "react";
import Card from "../components/molecule/card";

const WoodsPage = () => {
  const [woodsData, setWoodsData] = useState([]);

  useEffect(() => {
    const fetchWoods = async () => {
      try {
        const response = await fetch("https://mywoods-backend-r8k3.onrender.com/api/woods"); 
        const result = await response.json();
        
        console.log("Backend se ye data aaya:", result); // Debugging ke liye terminal/console me check karne ke liye

        // Agar result khud array hai toh direct set karo, nahi toh uske andar ki proper key nikaalo
        if (Array.isArray(result)) {
          setWoodsData(result);
        } else if (result.data && Array.isArray(result.data)) {
          setWoodsData(result.data); // Agar object ke andar '.data' array hai
        } else if (result.woods && Array.isArray(result.woods)) {
          setWoodsData(result.woods); // Agar object ke andar '.woods' array hai
        }
      } catch (error) {
        console.error("Data fetch karne me dikkat aayi:", error);
      }
    };

    fetchWoods();
  }, []);

  return (
    <div>
      <div className="cardsClass">
        {/* Safe map execution using conditional checking */}
        {Array.isArray(woodsData) && woodsData.map((item) => (
          <Card key={item._id || item.id} item={item} />
        ))}
      </div>
    </div>
  );
};

export default WoodsPage;