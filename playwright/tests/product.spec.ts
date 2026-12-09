import { test } from '@playwright/test';
import { ProductPage } from '../pages/ProductPage';
test.beforeEach(async ({page}) => { await new ProductPage(page).openClassic(); });
test('TC01 Classic T-Shirt title and price',async ({page})=>{ await new ProductPage(page).price(); });
test('TC02 M White available',async ({page})=>{const p=new ProductPage(page); await p.selectSize('M'); await p.selectColor('White'); await p.variantId(); await p.available(); await p.price();});
test('TC03 switch size and color',async ({page})=>{const p=new ProductPage(page); await p.selectSize('M'); await p.selectColor('White'); const id=await p.variantId(); await p.selectSize('L'); await p.selectColor('Black'); await p.switchedFrom(id); await p.available(); await p.price();});
test('TC04 cart counter synchronization',async ({page})=>{const p=new ProductPage(page); await p.cartCount(0); await p.selectSize('M'); await p.selectColor('White'); await p.add(); await p.cartCount(1);});
test('TC05 S Black unavailable',async ({page})=>{const p=new ProductPage(page); await p.selectSize('S'); await p.selectColor('Black'); await p.variantId(); await p.unavailable(); await p.cartCount(0);});
test('TC06 incomplete selection',async ({page})=>{const p=new ProductPage(page); await p.selectSize('M'); await p.unavailable(); await p.cartCount(0);});
