$(document).ready(function() {

    let polz_priceLeft = $("#polz_price").siblings(".polzunok-container_input").children(".polzunok-input-left");
    let polz_priceRight = $("#polz_price").siblings(".polzunok-container_input").children(".polzunok-input-right");

    $("#polz_price").slider({
        min: 0,
        max: 5000,
        values: [0, 5000],
        range: true,
        animate: "fast",
        slide : function(event, ui) {    
            polz_priceLeft.val(ui.values[ 0 ]);   
            polz_priceRight.val(ui.values[ 1 ]);  
        }    
    });

    polz_priceLeft.val($("#polz_price").slider("values", 0));
    polz_priceRight.val($("#polz_price").slider("values", 1));
    $("#polz_price").closest(".polzunok-container input").change(function() {
        var input_left = polz_priceLeft.val().replace(/[^0-9]/g, ''),    
        opt_left = $("#polz_price").slider("option", "min"),
        where_right = $("#polz_price").slider("values", 1),
        input_right = polz_priceRight.val().replace(/[^0-9]/g, ''),    
        opt_right = $("#polz_price").slider("option", "max"),
        where_left = $("#polz_price").slider("values", 0); 
        if (input_left > where_right) { 
            input_left = where_right; 
        }
        if (input_left < opt_left) {
            input_left = opt_left; 
        }
        if (input_left == "") {
        input_left = 0;    
        }        
        if (input_right < where_left) { 
            input_right = where_left; 
        }
        if (input_right > opt_right) {
            input_right = opt_right; 
        }
        if (input_right == "") {
        input_right = 0;    
        }    
        polz_priceLeft.val(input_left); 
        polz_priceRight.val(input_right); 
        if (input_left != where_left) {
            $("#polz_price").slider("values", 0, input_left);
        }
        if (input_right != where_right) {
            $("#polz_price").slider("values", 1, input_right);
        }
    });


    let polz_polzovLeft = $("#polz_polzov").siblings(".polzunok-container_input").children(".polzunok-input-left");
    let polz_polzovRight = $("#polz_polzov").siblings(".polzunok-container_input").children(".polzunok-input-right");

    $("#polz_polzov").slider({
        min: 0,
        max: 3000,
        values: [0, 3000],
        range: true,
        animate: "fast",
        slide : function(event, ui) {    
            polz_polzovLeft.val(ui.values[ 0 ]);   
            polz_polzovRight.val(ui.values[ 1 ]);  
        }    
    });

    polz_polzovLeft.val($("#polz_polzov").slider("values", 0));
    polz_polzovRight.val($("#polz_polzov").slider("values", 1));
    $("#polz_polzov").closest(".polzunok-container input").change(function() {
        var input_left = polz_polzovLeft.val().replace(/[^0-9]/g, ''),    
        opt_left = $("#polz_polzov").slider("option", "min"),
        where_right = $("#polz_polzov").slider("values", 1),
        input_right = polz_polzovRight.val().replace(/[^0-9]/g, ''),    
        opt_right = $("#polz_polzov").slider("option", "max"),
        where_left = $("#polz_polzov").slider("values", 0); 
        if (input_left > where_right) { 
            input_left = where_right; 
        }
        if (input_left < opt_left) {
            input_left = opt_left; 
        }
        if (input_left == "") {
        input_left = 0;    
        }        
        if (input_right < where_left) { 
            input_right = where_left; 
        }
        if (input_right > opt_right) {
            input_right = opt_right; 
        }
        if (input_right == "") {
        input_right = 0;    
        }    
        polz_polzovLeft.val(input_left); 
        polz_polzovRight.val(input_right); 
        if (input_left != where_left) {
            $("#polz_polzov").slider("values", 0, input_left);
        }
        if (input_right != where_right) {
            $("#polz_polzov").slider("values", 1, input_right);
        }
    });




    let polz_sbrosLeft = $("#polz_sbros").siblings(".polzunok-container_input").children(".polzunok-input-left");
    let polz_sbrosRight = $("#polz_sbros").siblings(".polzunok-container_input").children(".polzunok-input-right");

    $("#polz_sbros").slider({
        min: 0,
        max: 2000,
        values: [0, 2000],
        range: true,
        animate: "fast",
        slide : function(event, ui) {    
            polz_sbrosLeft.val(ui.values[ 0 ]);   
            polz_sbrosRight.val(ui.values[ 1 ]);  
        }    
    });

    polz_sbrosLeft.val($("#polz_sbros").slider("values", 0));
    polz_sbrosRight.val($("#polz_sbros").slider("values", 1));
    $("#polz_sbros").closest(".polzunok-container input").change(function() {
        var input_left = polz_sbrosLeft.val().replace(/[^0-9]/g, ''),    
        opt_left = $("#polz_sbros").slider("option", "min"),
        where_right = $("#polz_sbros").slider("values", 1),
        input_right = polz_sbrosRight.val().replace(/[^0-9]/g, ''),    
        opt_right = $("#polz_sbros").slider("option", "max"),
        where_left = $("#polz_sbros").slider("values", 0); 
        if (input_left > where_right) { 
            input_left = where_right; 
        }
        if (input_left < opt_left) {
            input_left = opt_left; 
        }
        if (input_left == "") {
        input_left = 0;    
        }        
        if (input_right < where_left) { 
            input_right = where_left; 
        }
        if (input_right > opt_right) {
            input_right = opt_right; 
        }
        if (input_right == "") {
        input_right = 0;    
        }    
        polz_sbrosLeft.val(input_left); 
        polz_sbrosRight.val(input_right); 
        if (input_left != where_left) {
            $("#polz_sbros").slider("values", 0, input_left);
        }
        if (input_right != where_right) {
            $("#polz_sbros").slider("values", 1, input_right);
        }
    });




    let polz_proizvodLeft = $("#polz_proizvod").siblings(".polzunok-container_input").children(".polzunok-input-left");
    let polz_proizvodRight = $("#polz_proizvod").siblings(".polzunok-container_input").children(".polzunok-input-right");

    $("#polz_proizvod").slider({
        min: 0,
        max: 1000,
        values: [0, 1000],
        range: true,
        animate: "fast",
        slide : function(event, ui) {    
            polz_proizvodLeft.val(ui.values[ 0 ]);   
            polz_proizvodRight.val(ui.values[ 1 ]);  
        }    
    });

    polz_proizvodLeft.val($("#polz_proizvod").slider("values", 0));
    polz_proizvodRight.val($("#polz_proizvod").slider("values", 1));
    $("#polz_proizvod").closest(".polzunok-container input").change(function() {
        var input_left = polz_proizvodLeft.val().replace(/[^0-9]/g, ''),    
        opt_left = $("#polz_proizvod").slider("option", "min"),
        where_right = $("#polz_proizvod").slider("values", 1),
        input_right = polz_proizvodRight.val().replace(/[^0-9]/g, ''),    
        opt_right = $("#polz_proizvod").slider("option", "max"),
        where_left = $("#polz_proizvod").slider("values", 0); 
        if (input_left > where_right) { 
            input_left = where_right; 
        }
        if (input_left < opt_left) {
            input_left = opt_left; 
        }
        if (input_left == "") {
        input_left = 0;    
        }        
        if (input_right < where_left) { 
            input_right = where_left; 
        }
        if (input_right > opt_right) {
            input_right = opt_right; 
        }
        if (input_right == "") {
        input_right = 0;    
        }    
        polz_proizvodLeft.val(input_left); 
        polz_proizvodRight.val(input_right); 
        if (input_left != where_left) {
            $("#polz_proizvod").slider("values", 0, input_left);
        }
        if (input_right != where_right) {
            $("#polz_proizvod").slider("values", 1, input_right);
        }
    });



		$(".filtr_btn-close").click(function() {
           $(this).parents(".filtr_cont-item_btn").first().removeClass("filtr_focus");
           $(this).parents(".filtr_cont-item_btn").first().toggleClass("active_fltr");
        });

      $(".filtr_cont-item_btn").click(function() {
        $(this).toggleClass('active_fltr');
      });

        $(document).mouseup( function(e){
            var filtr_close = $(".filtr_cont-item_btn.active_fltr").parents(".filtr_cont-items"); 
            if ( !filtr_close.is(e.target)
                && filtr_close.has(e.target).length === 0 ) { 
            $(".filtr_cont-item_btn").removeClass("active_fltr"); 
            }
        });

      
        $(".form_input_check input[type=checkbox]" ).change(function() {
            if ($(".form_input_check input[type=checkbox]:checked" ).length > 0) {
                $( ".filtr-item_contant-box" ).addClass( "active_fltr" );
            } else {
                $( ".filtr-item_contant-box" ).removeClass( "active_fltr" );
            }
        });

    
});