import { NavLink, Route, Switch } from "react-router-dom";

import "./App.css";
import Home from "./Components/Home";
import PageNotFound from "./Components/PageNotFound";
import Product from "./Components/Product";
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
      <Route exact component={Product} path="/product" />
      <Route exact component={Home} path="/" />
      <Route component={PageNotFound} path="*" />
    </Switch>
  </>
);

export default App;
