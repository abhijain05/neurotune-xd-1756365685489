sap.ui.define([
	"sap/ui/core/mvc/Controller",
	"sap/ui/model/json/JSONModel"
], function(Controller, JSONModel) {
	"use strict";

	return Controller.extend("converted.jainmitralandingview.controller.JainMitraLandingView", {
		onInit: function() {
			// Load mock data
			var oModel = new JSONModel();
			oModel.loadData("model/mockData/mockData.json"); // Load your mock data file
			this.getView().setModel(oModel);
		},
		onOpenJainMitra: function() {
			// Open Jain Mitra website in a new tab
			window.open("https://www.jainmitra.com", "_blank");
		}
	});
});
