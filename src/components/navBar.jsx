import React, { useState, useEffect, useRef } from 'react';
import { 
  LayoutDashboard, 
  Box, 
  Table, 
  FormInput, 
  BarChart2,
  Image, 
  User, 
  FileWarning, 
  BookText, 
  Layers,
  Package,
  ClipboardList,
  FileText
} from 'lucide-react';
import './navBar.css';
import { Link } from 'react-router-dom';
const NavBar=()=>
{
    return(
        <>
        <div className="images">
            {/* <div className='left'><img src=""></img></div> */}
            <div className='right'><h4>JOHN DOE</h4><h6>admin</h6></div>
            <div className='container'>
                <ul className='navBar'>
                    <li className='nav1'><User size={18}/>user Profile</li>
                    <li className='nav2'><Layers size={18}/>category</li>
                    <li className='nav3'><Package size={18}/>Products</li>
                    <li className='nav3'><ClipboardList size={18}/>Orders</li>
                    <li className='nav4'><FormInput size={18}/>Forms</li>
                    <li className='nav5'><FileText size={18}/>Pages
                    </li>
                </ul>
            </div>
        </div>
        </>
    )
}
export default NavBar