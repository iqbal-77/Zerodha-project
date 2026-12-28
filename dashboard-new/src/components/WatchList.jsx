import React, { useState, useContext, useEffect } from "react";
import { watchlist } from "../data/data";
import { Tooltip } from "@mui/material";
import { BarChartOutlined, KeyboardArrowDown, KeyboardArrowUp, MoreHorizOutlined } from "@mui/icons-material"
import GeneralContext from "./GeneralContext";
import { DoughnutChart } from "./DoughnutChart";
import axios from "axios"

const labels = watchlist.map((stock) => stock["name"]);

const WatchList = () => {

  const data = {
    labels,
    datasets: [
      {
        label: 'Price',
        data: watchlist.map((stock)=> stock.price),
        backgroundColor: [
          'rgba(255, 99, 132, 0.2)',
          'rgba(54, 162, 235, 0.2)',
          'rgba(255, 206, 86, 0.2)',
          'rgba(75, 192, 192, 0.2)',
          'rgba(153, 102, 255, 0.2)',
          'rgba(255, 159, 64, 0.2)'
        ],
        borderColor: [
          'rgba(255, 99, 132, 1)',
          'rgba(54, 162, 235, 1)',
          'rgba(255, 206, 86, 1)',
          'rgba(75, 192, 192, 1)',
          'rgba(153, 102, 255, 1)',
          'rgba(255, 159, 64, 1)'
        ],
        borderWidth: 1
      }
    ]
  }

  return (

    <div className="watchlist-container">
      <div className="search-container">
        <input
          type="text"
          name="search"
          id="search"
          placeholder="Search eg: infy, bse, nifty fut weekly, gold mcx"
          className="search"
        />

        <span className="counts"> {watchlist.length} / 50 </span>
      </div>

      <ul className="list">
        {watchlist.map((stock, index) => {
          return <WatchListItem stock={stock} key={index} />;
        })}
      </ul>
      <DoughnutChart data={data}/>
    </div>
    
  );
};

export default WatchList;

const WatchListItem = ({ stock }) => {
  const [showWatchlistActions, setShowWatchlistActions] = useState(false);

  const handleMouseEnter = (e) => {
    setShowWatchlistActions(true);
  };

  const handleMouseLeave = (e) => {
    setShowWatchlistActions(false);
  };

  return (
    <li onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
      <div className="item">
        <p className={stock.isDown ? "down" : "up"}>{stock.name}</p>
        <div className="itemInfo">
          <span className="percent">{stock.percent}</span>
          {stock.isDown ? ( <KeyboardArrowDown className="down" /> ) : (<KeyboardArrowUp className="up"/>)}
          <span className="percent">{stock.price}</span>
        </div>
      </div>
      {showWatchlistActions && <WatchListActions uid={stock.name} />}
    </li>
  );
};

const WatchListActions = ({uid})=>{

  const { openBuyWindow } = useContext(GeneralContext)

  return(
    <span className="actions">
      <span>
        <Tooltip 
        title="Buy (B)"
        placement="top"
        arrow
         >
          <button 
          className="buy"
          onClick={()=> openBuyWindow(uid)}
          >Buy</button>
        </Tooltip>

        <Tooltip 
        title="Sell (S)"
        placement="top"
        arrow
         >
          <button className="sell">Sell</button>
        </Tooltip>

        <Tooltip 
        title="Analytics (A)"
        placement="top"
        arrow
         >
          <button className="action">
            <BarChartOutlined  className="icon"/>
          </button>
        </Tooltip>

        <Tooltip 
        title="More"
        placement="top"
        arrow
         >
          <button className="action">
            <MoreHorizOutlined className="icon"/>
          </button>
        </Tooltip>


      </span>
    </span>
  )
}
