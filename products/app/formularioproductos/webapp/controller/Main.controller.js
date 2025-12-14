sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/m/MessageBox",
    "sap/ui/model/json/JSONModel"
], (Controller, MessageToast, MessageBox, JSONModel) => {
    "use strict";

    return Controller.extend("com.carrefour.formularioproductos.controller.Main", {
        onInit() {
            // Modelo local para el form (lo que el usuario escribe)
            this.getView().setModel(new JSONModel({
                codigo: "",
                descripcion: "",
                precio: null
            }), "new");
        },

        async onSave() {
            const oView = this.getView();
            const oODataModel = oView.getModel(); // default OData V4
            const oData = oView.getModel("new").getData();

            if (!oData.codigo || !oData.descripcion || oData.precio === null || oData.precio === "") {
                MessageBox.warning("Completá código, descripción y precio.");
                return;
            }

            try {
                const oListBinding = oODataModel.bindList("/productos");
                const oContext = oListBinding.create({
                    Codigo: oData.codigo,
                    Descripcion: oData.descripcion,
                    Precio: Number(oData.precio)
                });

                await oContext.created(); // espera confirmación del backend

                MessageToast.show("Producto creado OK");
                this.onClear();
            } catch (e) {
                MessageBox.error("Error creando producto.\n" + (e?.message || e));
            }
        },

        onClear() {
            this.getView().getModel("new").setData({
                codigo: "",
                descripcion: "",
                precio: null
            });
        }
    });
});
