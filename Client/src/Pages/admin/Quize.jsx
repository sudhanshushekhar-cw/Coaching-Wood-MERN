import { Card, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {React, useEffect} from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Quize = ()=>{
    const navigate = useNavigate();
    useEffect(()=>{
        const fetchAllTest = async ()=>{
            const res = await axios.get("http://localhost:5000/api/v1/quize/", {
                withCredentials: true,
            }).then((res)=> console.log(res.data))
            .catch((err)=> console.log(err));
        }
    })
    return(
        <div className="md:p-10 p-4 w-full h-screen">
            <Button className="bg-blue-500" onClick={() => navigate("create")}>
                Create 
            </Button>
            
        </div>
             
        
    )
}

export default Quize;