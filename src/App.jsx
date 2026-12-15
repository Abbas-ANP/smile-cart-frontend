import { Redirect, Route, Switch } from "react-router-dom";
import routes from "routes";

import "./App.css";
import PageNotFound from "./Components/Commons/PageNotFound";
import Product from "./Components/Product";
import ProductList from "./Components/ProductList";

const App = () => (
  <Switch>
    <Route exact component={ProductList} path={routes.products.index} />
    <Route exact component={Product} path={routes.products.show} />
    <Redirect exact from="/" to={routes.products.index} />
    <Route component={PageNotFound} path="*" />
  </Switch>
);

export default App;
