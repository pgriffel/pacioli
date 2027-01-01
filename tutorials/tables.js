
Pacioli._standard_column_make_column = function (lcl_header, lcl_value, lcl_decimals, lcl_show_total, lcl_total) {
return Pacioli._base_base_tuple(
lcl_header, 
lcl_value, 
lcl_decimals, 
lcl_show_total, 
lcl_total);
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

Pacioli._standard_column_default_column = function (lcl_header, lcl_value) {
return Pacioli._standard_column_make_column(
lcl_header, 
lcl_value, 
Pacioli._base_base_nothing(
), 
true, 
Pacioli._base_base_nothing(
));
}
Pacioli.compute_sbase_mole = function () {
return {symbol: "mol"}
}
Pacioli.compute_sbase_ampere = function () {
return {symbol: "A"}
}
Pacioli.compute_sbase_pi = function () {
return {definition: Pacioli._dimnum(3.141592653589793, []), symbol: "pi"}

}
Pacioli.compute_sbase_becquerel = function () {
return {definition: Pacioli._dimnum(1.0000000000000000000000000, [['second',-1]]), symbol: "Bq"}

}
Pacioli.compute_sbase_coulomb = function () {
return {definition: Pacioli._dimnum(1, [['second',1],['ampere',1]]), symbol: "C"}

}
Pacioli.compute_sbase_gram = function () {
return {symbol: "g"}
}
Pacioli.compute_sbase_metre = function () {
return {symbol: "m"}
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
Pacioli.compute_sbase_percent = function () {
return {definition: Pacioli._dimnum(0.01, []), symbol: "%"}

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

Pacioli.compute_tables_hour_per_day = function () {
return Pacioli._mat([[0,0,23.9999999999999999999462400]], [['hour',1],['day',-1]], [], [], [], []);
}

Pacioli.compute_index_tables_Planet = function () {
return Pacioli._index('index_tables_Planet', 'Planet', Pacioli.tagList([ "Mercury","Venus","Earth","Mars","Jupiter","Saturn","Uranus","Neptune" ]))
}
Pacioli.compute_sbase_sidereal_day = function () {
return {definition: Pacioli._dimnum(0.9972685185185185, [['day',1]]), symbol: "sid"}

}

Pacioli.compute_tables_sidereal_day_per_day = function () {
return Pacioli._mat([[0,0,1.0027389629079430110508891]], [['sidereal_day',1],['day',-1]], [], [], [], []);
}

Pacioli.compute_tables_day_length = function () {
return Pacioli._mat([[0,0,1408],[1,0,5832],[2,0,24],[3,0,24.62],[4,0,9.9],[5,0,10.7],[6,0,17.2],[7,0,16.1]], [['hour',1],['day',-1]], ['index_tables_Planet'], [], [], []);
}

Pacioli.tables_relative_day_columns = function (lcl_earth_days) {
return (function (lcl_hours) {  return (function (lcl_solar_days) {  return (function (lcl_sidereal_days) {  return Pacioli._base_base_tuple(
Pacioli._standard_column_default_column(
"Hours", 
lcl_hours), 
Pacioli._standard_column_default_column(
"Solar Days", 
lcl_solar_days), 
Pacioli._standard_column_default_column(
"Sidereal Days", 
lcl_sidereal_days));})(
Pacioli._base_matrix_scale(
Pacioli.fetchValue('tables', 'sidereal_day_per_day'), 
lcl_solar_days));})(
Pacioli._base_matrix_scale_down(
lcl_hours, 
Pacioli.fetchValue('tables', 'hour_per_day')));})(
Pacioli._base_matrix_scale(
lcl_earth_days, 
Pacioli.fetchValue('tables', 'day_length')));
}

Pacioli.tables_total_hours = function (lcl_days) {
return Pacioli._base_matrix_scale(
lcl_days, 
Pacioli.fetchValue('tables', 'day_length'));
}
Pacioli.compute_sbase_earthmass = function () {
return {definition: Pacioli._dimnum(5972, [['yotta:gram',1]]), symbol: "earth"}

}
Pacioli.compute_sbase_sunmass = function () {
return {definition: Pacioli._dimnum(1988920000, [['yotta:gram',1]]), symbol: "sun"}

}

Pacioli.compute_tables_planetary_mass = function () {
return Pacioli._mat([[0,0,330.1],[1,0,4867],[2,0,5972],[3,0,641.7],[4,0,1899000],[5,0,568500],[6,0,86820],[7,0,102400]], [['yotta:gram',1]], ['index_tables_Planet'], [], [], []);
}

Pacioli.compute_tables_N = function () {
return Pacioli._const(11);
}

Pacioli.compute_tables_cubes = function () {
return (function (lcl__c_accu1) {  return Pacioli._base_list_loop_list(
lcl__c_accu1, 
function (lcl__c_accu0, lcl_n) {  return Pacioli._base_system__add_mut(
lcl__c_accu0, 
(function (lcl_multiply1) {  return Pacioli._base_matrix_multiply(
Pacioli._base_matrix_multiply(
lcl_multiply1, 
lcl_multiply1), 
lcl_multiply1);})(
lcl_n));}, 
Pacioli._base_list_naturals(
Pacioli.fetchValue('tables', 'N')));})(
Pacioli._base_list_empty_list(
));
}

Pacioli.compute_tables_planetary_density = function () {
return Pacioli._mat([[0,0,5.43],[1,0,5.24],[2,0,5.514],[3,0,3.91],[4,0,1.24],[5,0,0.62],[6,0,1.24],[7,0,1.61]], [['gram',1],['centi:metre',-3]], ['index_tables_Planet'], [], [], []);
}

Pacioli.compute_tables_exponents = function () {
return (function (lcl__c_accu3) {  return Pacioli._base_list_loop_list(
lcl__c_accu3, 
function (lcl__c_accu2, lcl_n) {  return Pacioli._base_system__add_mut(
lcl__c_accu2, 
Pacioli._base_matrix_expt(
Pacioli._const(2), 
lcl_n));}, 
Pacioli._base_list_naturals(
Pacioli.fetchValue('tables', 'N')));})(
Pacioli._base_list_empty_list(
));
}

Pacioli.compute_tables_squares = function () {
return (function (lcl__c_accu5) {  return Pacioli._base_list_loop_list(
lcl__c_accu5, 
function (lcl__c_accu4, lcl_n) {  return Pacioli._base_system__add_mut(
lcl__c_accu4, 
(function (lcl_multiply0) {  return Pacioli._base_matrix_multiply(
lcl_multiply0, 
lcl_multiply0);})(
lcl_n));}, 
Pacioli._base_list_naturals(
Pacioli.fetchValue('tables', 'N')));})(
Pacioli._base_list_empty_list(
));
}
