import { Typography } from "neetoui";
import { Link } from "react-router-dom";

const ProductListItem = ({ imageUrl, name, offerPrice, slug }) => (
  <Link
    className="neeto-ui-border-black nerto-ui-rounded-xl flex w-48 flex-col items-center justify-between border p-4"
    to={`products/${slug}`}
  >
    <img alt={name} className="text-center" src={imageUrl} />
    <Typography className="text-center" weight="semibold">
      {name}
    </Typography>
    <Typography>${offerPrice}</Typography>
  </Link>
);

export default ProductListItem;
