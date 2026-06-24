const Listing = require("../models/listing.js");
const getCoordinates = require("../utils/fetchapi.js");

module.exports.index = async (req, res) => {

    const page = parseInt(req.query.page) || 1;
    const limit = 8;
    const totalListings = await Listing.countDocuments();
    const totalPages = Math.ceil(totalListings / limit);

    let listings = await Listing.find({}).limit(limit).skip((page - 1) * limit);
    res.render("listings/index.ejs", { 
        listings,
        current: page,
        totalPages,
        isSearchOrFilter : false
    });
}

module.exports.renderNewForm =   (req, res) => {
    res.render("listings/new.ejs");
}

module.exports.createListing = async (req, res) => {
    let location = req.body.listing.location;

    const coords = await getCoordinates(location);
    if (!coords) return res.send({ error: "Location not found" });    

    let url = req.file.path;
    let filename = req.file.filename;
    let newListing = new Listing(req.body.listing);
    newListing.owner = req.user._id;
    newListing.image= { url, filename};
    newListing.geometry = { type: "Point", coordinates: [coords.lon, coords.lat] };
    await newListing.save();

    req.flash("success", "New Listing is created");
    res.redirect("/listings");
} 

module.exports.renderListing = async (req, res) => {
    let { id } = req.params;
    let listing = await Listing.findById(id)
    .populate({path: "reviews",
        populate: {
            path: "author",
    }})
    .populate("owner");
    if(!listing ) {
        req.flash("error", "You requested listing does not exist ");
        return res.redirect("/listings");
    }
    res.render("listings/show.ejs", { listing });
}

module.exports.renderEditForm = async (req, res) => {
    let { id } = req.params;
    let listing = await Listing.findById(id); 
    if(!listing) {
        req.flash("error", "Your requested listing does not exist");
        return res.redirect("/listings");
    }

    let originalImageUrl = listing.image.url;
    originalImageUrl = originalImageUrl.replace("/upload", "/upload/e_blur:300");

    res.render("listings/edit.ejs", { listing, originalImageUrl });
}

module.exports.updateListing = async (req, res) => {
    let { id } = req.params;
    let oldListing = await Listing.findById(id);

    let listing = await Listing.findByIdAndUpdate(id, {...req.body.listing}, { new: true });  //The spread operator ... copies all fields into a new object.
    
    //for edit image
    if( typeof req.file !== "undefined") {
        let url = req.file.path;
        let filename = req.file.filename;

        listing.image = { url,  filename};
        await listing.save();
    }
    
    if ( oldListing.location !== req.body.listing.location) {
        let location = req.body.listing.location;

        const coordinates = await getCoordinates(location);
        
        if (!coordinates) {
        req.flash("error", "Location not found");
        return res.redirect(`/listings/${id}/edit`);
        }
        
        listing.geometry = {
            type: "Point", 
            coordinates: [coordinates.lon, coordinates.lat] 
        };
        listing.location = location;
    }

    await listing.save();

    req.flash("success", "Listing is updated");
    res.redirect(`/listings/${id}`);  //show route
}

module.exports.destroyListing = async (req, res) => {
    let { id } = req.params;
    let deletedListing = await Listing.findByIdAndDelete(id);
    
    req.flash("success", "Listing is deleted");
    res.redirect("/listings");
}

module.exports.renderSearchListing = async (req,res) =>{
    let { query} = req.query;

    if(!query){
        return res.redirect("/listings");
    }

    let listings = await Listing.find({
        $or: [
            {
                title:{
                    $regex: query,
                    $options: "i",
                }
            },
            {
                location : {
                    $regex: query,
                    $options: 'i'
                }
            },
            {
                country: {
                    $regex: query,
                    $options: "i"
                }
            },
            {
                description: {
                    $regex: query,
                    $options: "i"
                }
            }
        ]
    });
    res.render("listings/index.ejs", { 
        listings, 
        
        isSearchOrFilter: true,
    });
}

module.exports.renderFilterListing = async (req,res) =>{
    let { category } = req.query;

    const listings = await Listing.find({ category })
    res.render("listings/index.ejs", { listings, isSearchOrFilter: true });
}