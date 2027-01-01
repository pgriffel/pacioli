
Pacioli._standard_matrix_set_precision = function (lcl_n) {
return Pacioli._base_system__set_precision(
Pacioli._base_matrix_magnitude(
lcl_n));
}

Pacioli._standard_matrix_right_inverse = function (lcl_A) {
return Pacioli._base_matrix_solve(
lcl_A, 
Pacioli._base_matrix_left_identity(
lcl_A));
}

Pacioli._standard_matrix_inverse = function (lcl_x) {
return Pacioli._standard_matrix_right_inverse(
lcl_x);
}

Pacioli._standard_matrix_kleene = function (lcl_x) {
return Pacioli._standard_matrix_inverse(
Pacioli._base_matrix_minus(
Pacioli._base_matrix_left_identity(
lcl_x), 
lcl_x));
}

Pacioli._standard_matrix_closure = function (lcl_x) {
return Pacioli._base_matrix_minus(
Pacioli._standard_matrix_kleene(
lcl_x), 
Pacioli._base_matrix_left_identity(
lcl_x));
}

Pacioli.compute__base_matrix__ = function () {
return Pacioli._coords(0,1,[]);
}

Pacioli._standard_matrix_delta = function (lcl_p) {
return Pacioli._base_matrix_make_matrix(
Pacioli.tagList([Pacioli._base_base_tuple(
lcl_p, 
Pacioli.fetchValue('_base_matrix', '_'), 
Pacioli._const(1))]));
}
Pacioli.compute_sbase_percent = function () {
return {definition: Pacioli._dimnum(0.01, []), symbol: "%"}

}

Pacioli.compute__standard_misc_percent_conv = function () {
return Pacioli._mat([[0,0,100.0000000000000000000000000]], [['percent',1]], [], [], [], []);
}

Pacioli._standard_misc_to_percentage = function (lcl_x) {
return Pacioli._base_matrix_scale(
Pacioli.fetchValue('_standard_misc', 'percent_conv'), 
lcl_x);
}

Pacioli._standard_misc_printf = function (...varargs) {
const lcl_args = Pacioli.tagList(varargs);return Pacioli._base_io_print(
Pacioli._base_base_apply(
Pacioli.fetchValue('_base_string', 'format'), 
lcl_args));
}
Pacioli.compute_sbase_mole = function () {
return {symbol: "mol"}
}
Pacioli.compute_sbase_metre = function () {
return {symbol: "m"}
}
Pacioli.compute_sbase_ampere = function () {
return {symbol: "A"}
}
Pacioli.compute_sbase_second = function () {
return {symbol: "s"}
}
Pacioli.compute_sbase_minute = function () {
return {definition: Pacioli._dimnum(60, [['second',1]]), symbol: "min"}

}
Pacioli.compute_sbase_hour = function () {
return {definition: Pacioli._dimnum(60, [['minute',1]]), symbol: "hr"}

}
Pacioli.compute_sbase_day = function () {
return {definition: Pacioli._dimnum(24, [['hour',1]]), symbol: "d"}

}
Pacioli.compute_sbase_pi = function () {
return {definition: Pacioli._dimnum(3.141592653589793, []), symbol: "pi"}

}
Pacioli.compute_sbase_becquerel = function () {
return {definition: Pacioli._dimnum(1.0000000000000000000000000, [['second',-1]]), symbol: "Bq"}

}
Pacioli.compute_sbase_gram = function () {
return {symbol: "g"}
}
Pacioli.compute_sbase_newton = function () {
return {definition: Pacioli._dimnum(1.0000000000000000000000000, [['kilo:gram',1],['second',-2],['metre',1]]), symbol: "N"}

}
Pacioli.compute_sbase_joule = function () {
return {definition: Pacioli._dimnum(1, [['newton',1],['metre',1]]), symbol: "J"}

}
Pacioli.compute_sbase_watt = function () {
return {definition: Pacioli._dimnum(1.0000000000000000000000000, [['joule',1],['second',-1]]), symbol: "W"}

}
Pacioli.compute_sbase_volt = function () {
return {definition: Pacioli._dimnum(1.0000000000000000000000000, [['watt',1],['ampere',-1]]), symbol: "V"}

}
Pacioli.compute_sbase_coulomb = function () {
return {definition: Pacioli._dimnum(1, [['second',1],['ampere',1]]), symbol: "C"}

}
Pacioli.compute_sbase_farad = function () {
return {definition: Pacioli._dimnum(1.0000000000000000000000000, [['coulomb',1],['volt',-1]]), symbol: "F"}

}
Pacioli.compute_sbase_weber = function () {
return {definition: Pacioli._dimnum(1, [['volt',1],['second',1]]), symbol: "Wb"}

}
Pacioli.compute_sbase_henry = function () {
return {definition: Pacioli._dimnum(1.0000000000000000000000000, [['weber',1],['ampere',-1]]), symbol: "H"}

}

Pacioli.compute_index__base_matrix_One = function () {
return Pacioli._index('index__base_matrix_One', 'One', Pacioli.tagList([ "_" ]))
}
Pacioli.compute_sbase_pascal = function () {
return {definition: Pacioli._dimnum(1.0000000000000000000000000, [['newton',1],['metre',-2]]), symbol: "Pa"}

}
Pacioli.compute_sbase_kelvin = function () {
return {symbol: "K"}
}
Pacioli.compute_sbase_degree_celcius = function () {
return {definition: Pacioli._dimnum(1, [['kelvin',1]]), symbol: "°C"}

}
Pacioli.compute_sbase_steradian = function () {
return {definition: Pacioli._dimnum(1.0000000000000000000000000, []), symbol: "sr"}

}
Pacioli.compute_sbase_ohm = function () {
return {definition: Pacioli._dimnum(1.0000000000000000000000000, [['volt',1],['ampere',-1]]), symbol: "Ω"}

}
Pacioli.compute_sbase_tesla = function () {
return {definition: Pacioli._dimnum(1.0000000000000000000000000, [['weber',1],['metre',-2]]), symbol: "T"}

}
Pacioli.compute_sbase_radian = function () {
return {definition: Pacioli._dimnum(1, []), symbol: "rad"}

}
Pacioli.compute_sbase_degree = function () {
return {definition: Pacioli._dimnum(0.0055555555555555555555556, [['pi',1],['radian',1]]), symbol: "°"}

}
Pacioli.compute_sbase_candela = function () {
return {symbol: "cd"}
}
Pacioli.compute_sbase_lumen = function () {
return {definition: Pacioli._dimnum(1.0000000000000000000000000, [['candela',1],['steradian',-1]]), symbol: "lm"}

}
Pacioli.compute_sbase_lux = function () {
return {definition: Pacioli._dimnum(1.0000000000000000000000000, [['lumen',1],['metre',-2]]), symbol: "lx"}

}
Pacioli.compute_sbase_dollar = function () {
return {symbol: "$"}
}
Pacioli.compute_sbase_decimals = function () {
return {symbol: "decs"}
}
Pacioli.compute_sbase_foot = function () {
return {definition: Pacioli._dimnum(0.3048, [['metre',1]]), symbol: "'"}

}
Pacioli.compute_sbase_katal = function () {
return {definition: Pacioli._dimnum(1.0000000000000000000000000, [['second',-1],['mole',1]]), symbol: "kat"}

}
Pacioli.compute_sbase_litre = function () {
return {definition: Pacioli._dimnum(1, [['deci:metre',3]]), symbol: "l"}

}
Pacioli.compute_sbase_gray = function () {
return {definition: Pacioli._dimnum(1.0000000000000000000000000, [['kilo:gram',-1],['joule',1]]), symbol: "Gy"}

}
Pacioli.compute_sbase_inch = function () {
return {definition: Pacioli._dimnum(0.0254, [['metre',1]]), symbol: "\""}

}
Pacioli.compute_sbase_siemens = function () {
return {definition: Pacioli._dimnum(1.0000000000000000000000000, [['volt',-1],['ampere',1]]), symbol: "S"}

}
Pacioli.compute_sbase_hertz = function () {
return {symbol: "Hz"}
}
Pacioli.compute_sbase_sievert = function () {
return {definition: Pacioli._dimnum(1.0000000000000000000000000, [['kilo:gram',-1],['joule',1]]), symbol: "Sv"}

}
Pacioli.compute_sbase_crate = function () {
return {definition: Pacioli._dimnum(0.025, [['metre',3]]), symbol: "crt"}

}
Pacioli.compute_sbase_piece = function () {
return {definition: Pacioli._dimnum(1, []), symbol: "pc"}

}

Pacioli.compute_index_bom_Product = function () {
return Pacioli._index('index_bom_Product', 'Product', Pacioli.tagList([ "Butter","Flour","Pastry","Apples","Sugar","ApplePie","PieceOfPie","CrateOfApples" ]))
}
Pacioli.compute_sbase_pie = function () {
return {definition: Pacioli._dimnum(1, []), symbol: "pie"}

}
Pacioli.compute_vbase_bom_Product_trade_unit = function() { return Pacioli._uvec('vbase_bom_Product_trade_unit','index_bom_Product',[['ApplePie', [['pie',1]]], ['PieceOfPie', [['piece',1]]], ['Butter', [['kilo:gram',1]]], ['Flour', [['kilo:gram',1]]], ['Pastry', [['kilo:gram',1]]], ['Apples', [['kilo:gram',1]]], ['CrateOfApples', [['crate',1]]], ['Sugar', [['kilo:gram',1]]]]); };
Pacioli.compute_vbase_bom_Product_unit = function() { return Pacioli._uvec('vbase_bom_Product_unit','index_bom_Product',[['ApplePie', [['pie',1]]], ['PieceOfPie', [['piece',1]]], ['Butter', [['gram',1]]], ['Flour', [['gram',1]]], ['Pastry', [['kilo:gram',1]]], ['Apples', [['gram',1]]], ['CrateOfApples', [['crate',1]]], ['Sugar', [['gram',1]]]]); };

Pacioli.compute_bom_price = function () {
return Pacioli._mat([[7,0,100],[1,0,0.80],[0,0,2.00],[4,0,0.50]], [['dollar',1]], ['index_bom_Product'], [['vbase_bom_Product_trade_unit',0,-1]], [], []);
}

Pacioli.compute_bom_BoM = function () {
return Pacioli._mat([[7,3,0.00005],[0,2,360.0],[1,2,550.0],[2,5,0.4],[3,5,750.0],[4,5,225.0],[0,5,115.0],[5,6,0.125]], [], ['index_bom_Product'], [['vbase_bom_Product_unit',0,1]], ['index_bom_Product'], [['vbase_bom_Product_unit',0,1]]);
}

Pacioli.compute_bom_conv = function () {
return Pacioli._mat([[0,0,1000.0000000000000000000000000],[1,1,1000.0000000000000000000000000],[2,2,1.0000000000000000000000000],[3,3,1000.0000000000000000000000000],[4,4,1000.0000000000000000000000000],[5,5,1.0000000000000000000000000],[6,6,1.0000000000000000000000000],[7,7,1.0000000000000000000000000]], [], ['index_bom_Product'], [['vbase_bom_Product_unit',0,1]], ['index_bom_Product'], [['vbase_bom_Product_trade_unit',0,1]]);
}

Pacioli.compute_bom_trade_BoM = function () {
return Pacioli._base_matrix_mmult(
Pacioli._base_matrix_mmult(
Pacioli._base_matrix_dim_inv(
Pacioli.fetchValue('bom', 'conv')), 
Pacioli.fetchValue('bom', 'BoM')), 
Pacioli.fetchValue('bom', 'conv'));
}

Pacioli.compute_bom_product_cost = function () {
return Pacioli._base_matrix_mmult(
Pacioli._base_matrix_transpose(
Pacioli._standard_matrix_closure(
Pacioli.fetchValue('bom', 'trade_BoM'))), 
Pacioli.fetchValue('bom', 'price'));
}

Pacioli.compute_bom_ingredient_breakdown = function () {
return Pacioli._base_matrix_mmult(
Pacioli._standard_matrix_closure(
Pacioli.fetchValue('bom', 'trade_BoM')), 
Pacioli._base_matrix_multiply(
Pacioli._standard_matrix_delta(
Pacioli._coords(6,8,[['PieceOfPie','index_bom_Product']])), 
Pacioli._unitmat([], ['index_bom_Product'], [['vbase_bom_Product_trade_unit',0,1]], [], [])));
}

Pacioli.compute_bom_cost_breakdown = function () {
return Pacioli._base_matrix_multiply(
Pacioli.fetchValue('bom', 'ingredient_breakdown'), 
Pacioli.fetchValue('bom', 'price'));
}

Pacioli.compute_bom_cost_breakdown_in_percentages = function () {
return Pacioli._standard_misc_to_percentage(
Pacioli._base_matrix_scale(
Pacioli._base_matrix_divide(
Pacioli._const(1), 
Pacioli._base_matrix_total(
Pacioli.fetchValue('bom', 'cost_breakdown'))), 
Pacioli.fetchValue('bom', 'cost_breakdown')));
}

Pacioli.compute_bom_BoM_closure = function () {
return Pacioli._standard_matrix_closure(
Pacioli.fetchValue('bom', 'BoM'));
}
