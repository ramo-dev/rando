import React from "react";
import ClientUI from "../components/ClientUi";

const page = async (
    {params
    }:{ 
    params :Promise<{ prompt : string }>
    }) => {

    const { prompt } = await params;

  return <ClientUI prompt={prompt}/>
}

export default page
