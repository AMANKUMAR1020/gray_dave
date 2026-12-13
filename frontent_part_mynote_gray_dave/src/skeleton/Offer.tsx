
const Offer = ({ isOffer, offer }: { isOffer: boolean | undefined, offer: string | undefined }) => {
  if (!isOffer)
    return null;

  return (
    <div className="absolute top-20 right-1 bg-amber-800 text-xs font-bold px-2 py-1 rounded-md rotate-45 origin-top-right">
      {offer}
    </div>
  );
};

export default Offer;