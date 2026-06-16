const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../models/listing.js");
const { validateListing } = require("../middlware.js");
const { isloggedIn, isOwner }  = require("../middlware.js");
const listingController = require("../controller/listings.js");
const multer  = require('multer');
const {storage} = require("../cloudconfig.js");
const upload = multer({ storage });

//Index Route and Create Route

router.route("/")
    .get(wrapAsync(listingController.index))
    .post(isloggedIn, upload.single('listing[image]'), validateListing, 
        wrapAsync(listingController.createListing))

//New Route

router.get("/new", isloggedIn, listingController.renderNewForm);

//search functionality

router.get('/search', wrapAsync(listingController.renderSearchListing));

//filters functionality

router.get('/filters',wrapAsync(listingController.renderFilterListing));


//Show Route, Update Route and Delete Route

router.route("/:id")
    .get(wrapAsync( listingController.renderListing))
    .put( isloggedIn, isOwner, upload.single('listing[image]'), validateListing,
        wrapAsync(listingController.updateListing))
    .delete( isloggedIn,isOwner, wrapAsync(listingController.destroyListing))



//Edit Route

router.get("/:id/edit",isloggedIn,isOwner, wrapAsync(listingController.renderEditForm));

module.exports = router;