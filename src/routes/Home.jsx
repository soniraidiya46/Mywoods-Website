import { useEffect, useState } from "react";
import HomeDetail from "../features/Home";
import Layout from "../layout/page";
import CardData from "../sampleData/cardData";
import { Col, Container, Row } from "react-bootstrap";
import Card from "../components/molecule/card";

const Home = () => {

    return (
        <>
            <HomeDetail data={CardData} />
           
        </>
    );
};

export default Home;