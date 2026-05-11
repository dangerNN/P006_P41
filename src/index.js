import Product from "./Product";
import './styles/style.css';
import json from './assets/json.json';
import xml from './assets/data.xml';
import csv from './assets/data.csv';
import $ from 'jquery';


const product = new Product ("Apple", 1.99);

console.log('JSON:', json);
console.log('XML:', xml);
console.log('CSV:', csv);
$('body').append('<p>jQuery is working!</p>');

console.log('Product:', product.toString());