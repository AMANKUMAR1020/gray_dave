

const Discount = ({ discount }: { discount: string | undefined}) => (
  <div className="absolute top-4 left-4 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-md">
    {discount}
  </div>
);

export default Discount;