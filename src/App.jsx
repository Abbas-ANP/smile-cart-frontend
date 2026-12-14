import { NavLink, Redirect, Route, Switch } from "react-router-dom";

// import "./App.css";
import PageNotFound from "./Components/Commons/PageNotFound";
import Product from "./Components/Product";
import ProductList from "./Components/ProductList";
// eslint-disable-next-line import/extensions

const App = () => (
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
    <Switch>
      <Route exact component={ProductList} path="/products" />
      <Route exact component={Product} path="/products/:slug" />
      <Redirect exact from="/" to="/products" />
      <Route component={PageNotFound} path="*" />
    </Switch>
  </>
);

export default App;
