import { useState } from "react";

import { NavLink, Redirect, Route, Switch } from "react-router-dom";
import routes from "routes";

import "./App.css";
import PageNotFound from "./Components/Commons/PageNotFound";
import Product from "./Components/Product";
import ProductList from "./Components/ProductList";
import CartItemsContext from "./Contexts/CartItemsContext";

const App = () => {
  const [cartItems, setCartItems] = useState([]);

  return (
    <>
      <div className="mx-4 my-2 flex space-x-2">
        <NavLink exact activeClassName="underline font-bold" to="/">
          Home
        </NavLink>
        <NavLink exact activeClassName="underline font-bold" to="/product">
          Product
        </NavLink>
        <NavLink exact activeClassName="underline font-bold" to="/about">
          About
        </NavLink>
      </div>
      <CartItemsContext.Provider value={[cartItems, setCartItems]}>
        <Switch>
          <Route exact component={ProductList} path={routes.products.index} />
          <Route exact component={Product} path={routes.products.show} />
          <Redirect exact from="/" to={routes.products.index} />
          <Route component={PageNotFound} path="*" />
        </Switch>
      </CartItemsContext.Provider>
    </>
  );
};

export default App;
