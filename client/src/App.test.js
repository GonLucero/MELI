import {render,screen,fireEvent,within} from '@testing-library/react';
import App from './App';
test('adds and removes a product from the simulated bag',()=>{render(<App/>);fireEvent.click(screen.getByRole('button',{name:'Agregar Notebook Pro 14 a la bolsa'}));const bag=screen.getByRole('dialog',{name:'Tu bolsa'});expect(within(bag).getByText('Notebook Pro 14')).toBeInTheDocument();fireEvent.click(within(bag).getByRole('button',{name:'Quitar Notebook Pro 14'}));expect(within(bag).getByText('Agregá un producto para empezar.')).toBeInTheDocument()});
