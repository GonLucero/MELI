import {render,screen,fireEvent,waitFor} from '@testing-library/react';
import App,{matchesProduct,toPesos} from './App';
const products=[{id:1,title:'Notebook Pro',price:900,category:'laptops',description:'Una notebook para trabajar.',thumbnail:'https://example.com/laptop.png',images:['https://example.com/laptop.png']},{id:2,title:'Phone',price:500,category:'smartphones',description:'Un teléfono',thumbnail:'https://example.com/phone.png'}];
beforeEach(()=>{window.history.replaceState({},'', '/');global.fetch=jest.fn().mockResolvedValue({ok:true,json:async()=>({products})})});
afterEach(()=>jest.restoreAllMocks());
test('loads API products, searches and opens the original product detail',async()=>{render(<App/>);await screen.findByRole('heading',{name:'Notebook Pro'});fireEvent.change(screen.getByLabelText('Buscar productos'),{target:{value:'Notebook'}});fireEvent.click(screen.getByRole('button',{name:'Buscar',exact:true}));await waitFor(()=>expect(screen.queryByRole('heading',{name:'Phone',exact:true})).not.toBeInTheDocument());fireEvent.click(await screen.findByRole('heading',{name:'Notebook Pro'}));expect(await screen.findByRole('heading',{name:'Descripción del producto'})).toBeInTheDocument();expect(fetch).toHaveBeenCalledWith('https://dummyjson.com/products?limit=0',expect.any(Object))});
test('supports searching the Spanish category without changing API product names',()=>{expect(matchesProduct(products[1],'celulares')).toBe(true);expect(matchesProduct(products[0],'teléfono')).toBe(false)});

test('converts USD products at the requested fixed factor without reconverting ARS',()=>{expect(toPesos({price:9.99})).toBe(14985);expect(toPesos({price:900,currency:'ARS'})).toBe(900)});
