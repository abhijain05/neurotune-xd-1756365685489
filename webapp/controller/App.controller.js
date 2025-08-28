sap.ui.define([
	"sap/ui/core/mvc/Controller",
	"sap/ui/core/UIComponent"
], function(Controller, UIComponent) {
	"use strict";

	return Controller.extend("converted.jainmitralandingview.controller.App", {
		onInit: function() {
			// Get the router instance
			var oRouter = UIComponent.getRouterFor(this);

			// Handle routing errors
			if (oRouter) {
				oRouter.attachBypassed(function(oEvent) {
					console.warn("Route bypassed:", oEvent.getParameter("hash"));
					// Redirect to default route or display an error message
				});

        // Navigate to the main view if no hash is present
				if (!window.location.hash || window.location.hash === "#") {
					oRouter.navTo("main");
				}
			} else {
				console.error("Router not found in App controller");
			}
		}
	});
});
