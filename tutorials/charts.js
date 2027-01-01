
Pacioli._standard_misc__list_sum = function (lcl_x) {
return Pacioli._base_list_fold_list(
Pacioli.fetchValue('_base_matrix', 'sum'), 
lcl_x);
}

Pacioli.compute__standard_misc_pi = function () {
return Pacioli._const(3.141592653589793);
}
Pacioli.compute_sbase_radian = function () {
return {definition: Pacioli._dimnum(1, []), symbol: "rad"}

}
Pacioli.compute_sbase_mole = function () {
return {symbol: "mol"}
}
Pacioli.compute_sbase_gram = function () {
return {symbol: "g"}
}
Pacioli.compute_sbase_ampere = function () {
return {symbol: "A"}
}
Pacioli.compute_sbase_metre = function () {
return {symbol: "m"}
}
Pacioli.compute_sbase_percent = function () {
return {definition: Pacioli._dimnum(0.01, []), symbol: "%"}

}
Pacioli.compute_sbase_candela = function () {
return {symbol: "cd"}
}

Pacioli.compute_index__base_matrix_One = function () {
return Pacioli._index('index__base_matrix_One', 'One', Pacioli.tagList([ "_" ]))
}
Pacioli.compute_sbase_second = function () {
return {symbol: "s"}
}
Pacioli.compute_sbase_hertz = function () {
return {symbol: "Hz"}
}
Pacioli.compute_sbase_kelvin = function () {
return {symbol: "K"}
}
Pacioli.compute_sbase_decimals = function () {
return {symbol: "decs"}
}

Pacioli.charts_random_avg = function (lcl_k) {
return Pacioli._base_matrix_divide(
Pacioli._standard_misc__list_sum(
(function (lcl__c_accu2) {  return Pacioli._base_list_loop_list(
lcl__c_accu2, 
function (lcl__c_accu0, lcl__1) {  return Pacioli._base_system__add_mut(
lcl__c_accu0, 
Pacioli._base_matrix_random(
));}, 
Pacioli._base_list_naturals(
lcl_k));})(
Pacioli._base_list_empty_list(
))), 
lcl_k);
}

Pacioli.charts_random_avg_pairs = function (lcl_k, lcl_n) {
return (function (lcl__c_accu5) {  return Pacioli._base_list_loop_list(
lcl__c_accu5, 
function (lcl__c_accu3, lcl__4) {  return Pacioli._base_system__add_mut(
lcl__c_accu3, 
Pacioli._base_base_tuple(
Pacioli.charts_random_avg(
lcl_k), 
Pacioli.charts_random_avg(
lcl_k)));}, 
Pacioli._base_list_naturals(
lcl_n));})(
Pacioli._base_list_empty_list(
));
}

Pacioli.charts_sine_wave = function (lcl_amplitude, lcl_frequency, lcl_start_time, lcl_end_time, lcl_nr_samples) {
return (function (lcl_w) {  return (function (lcl_dt) {  return (function (lcl__c_accu7) {  return Pacioli._base_list_loop_list(
lcl__c_accu7, 
function (lcl__c_accu6, lcl_i) {  return (function (lcl_t) {  return Pacioli._base_system__add_mut(
lcl__c_accu6, 
Pacioli._base_base_tuple(
lcl_t, 
Pacioli._base_matrix_multiply(
lcl_amplitude, 
Pacioli._base_matrix_sin(
Pacioli._base_matrix_multiply(
lcl_w, 
lcl_t)))));})(
Pacioli._base_matrix_sum(
lcl_start_time, 
Pacioli._base_matrix_multiply(
lcl_i, 
lcl_dt)));}, 
Pacioli._base_list_naturals(
lcl_nr_samples));})(
Pacioli._base_list_empty_list(
));})(
Pacioli._base_matrix_divide(
Pacioli._base_matrix_minus(
lcl_end_time, 
lcl_start_time), 
lcl_nr_samples));})(
Pacioli._base_matrix_multiply(
Pacioli._base_matrix_multiply(
Pacioli._base_matrix_multiply(
lcl_frequency, 
Pacioli._const(2)), 
Pacioli.fetchValue('_standard_misc', 'pi')), 
Pacioli._unitmat([['radian',1]], [], [], [], [])));
}

Pacioli.compute_index_charts_Continent = function () {
return Pacioli._index('index_charts_Continent', 'Continent', Pacioli.tagList([ "Asia","Africa","Americas","Europe","Oceania" ]))
}
Pacioli.compute_sbase_person = function () {
return {symbol: "prsn"}
}

Pacioli.compute_charts_example_wave = function () {
return Pacioli.charts_sine_wave(
Pacioli._const(0.2), 
Pacioli._base_matrix_divide(
Pacioli._const(1), 
Pacioli._unitmat([['second',1]], [], [], [], [])), 
Pacioli._base_matrix_multiply(
Pacioli._const(0), 
Pacioli._unitmat([['second',1]], [], [], [], [])), 
Pacioli._base_matrix_multiply(
Pacioli._const(8), 
Pacioli._unitmat([['second',1]], [], [], [], [])), 
Pacioli._const(100));
}

Pacioli.compute_charts_pie_chart_options = function () {
return Pacioli.tagList([Pacioli._base_base_tuple(
"caption", 
"My Pie Chart"), 
Pacioli._base_base_tuple(
"label", 
"Continent")]);
}

Pacioli.compute_charts_population = function () {
return Pacioli._mat([[0,0,4298723000],[1,0,1110635000],[2,0,972005000],[3,0,742452000],[4,0,38304000]], [['person',1]], ['index_charts_Continent'], [], [], []);
}

Pacioli.compute_charts_random_squares = function () {
return (function (lcl__c_accu9) {  return Pacioli._base_list_loop_list(
lcl__c_accu9, 
function (lcl__c_accu8, lcl_x) {  return Pacioli._base_system__add_mut(
lcl__c_accu8, 
Pacioli._base_matrix_expt(
Pacioli._base_matrix_random(
), 
Pacioli._const(2)));}, 
Pacioli._base_list_naturals(
Pacioli._const(1000)));})(
Pacioli._base_list_empty_list(
));
}
