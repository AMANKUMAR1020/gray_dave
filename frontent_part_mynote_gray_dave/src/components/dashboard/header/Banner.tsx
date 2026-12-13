
export default function Banner({showBanner, offerName}: { showBanner?: boolean, offerName?: string }) { 
    let BannerVisible = null;

    if(showBanner){
        BannerVisible = (<div className="bg-blue-600 rounded-lg p-4 mb-6 text-white">
                            <h2 className="text-xl font-semibold mb-2">Welcome to Your Travel Dashboard!</h2>
                            <p className="text-sm">{offerName}</p>
                        </div>)
    }
    return BannerVisible;
    
}