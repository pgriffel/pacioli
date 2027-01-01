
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

Pacioli.net_behavior_trace = function (lcl_events) {
return (function (lcl__c_accu2) {  return Pacioli._base_list_loop_list(
lcl__c_accu2, 
function (lcl__c_accu0, lcl__c_tup1) {  return Pacioli._base_base_apply(
function (lcl_transition, lcl_amount) {  return Pacioli._base_system__add_mut(
lcl__c_accu0, 
Pacioli._base_matrix_scale(
lcl_amount, 
Pacioli._standard_matrix_delta(
lcl_transition)));}, 
lcl__c_tup1);}, 
lcl_events);})(
Pacioli._base_list_empty_list(
));
}

Pacioli._petri_net_petri_net_petri_net_pre = function (lcl_record) {
return Pacioli._base_base_apply(
function (lcl_pre, lcl_post, lcl_marking) {  return lcl_pre;}, 
lcl_record);
}

Pacioli._petri_net_petri_net_transition_unit = function (lcl_net) {
return Pacioli._base_matrix_column_unit(
Pacioli._petri_net_petri_net_petri_net_pre(
lcl_net));
}

Pacioli._standard_misc_printf = function (...varargs) {
const lcl_args = Pacioli.tagList(varargs);return Pacioli._base_io_print(
Pacioli._base_base_apply(
Pacioli.fetchValue('_base_string', 'format'), 
lcl_args));
}

Pacioli._petri_net_petri_net_petri_net_places = function (lcl_net) {
return Pacioli._base_matrix_row_domain(
Pacioli._petri_net_petri_net_petri_net_pre(
lcl_net));
}

Pacioli._petri_net_petri_net_petri_net_post = function (lcl_record) {
return Pacioli._base_base_apply(
function (lcl_pre, lcl_post, lcl_marking) {  return lcl_post;}, 
lcl_record);
}

Pacioli._petri_net_petri_net_petri_net_transitions = function (lcl_net) {
return Pacioli._base_matrix_column_domain(
Pacioli._petri_net_petri_net_petri_net_pre(
lcl_net));
}

Pacioli.net_behavior_graph = function (lcl_net) {
return (function (lcl_C) {  return (function (lcl_P) {  return (function (lcl_arrows) {  return (function (lcl__c_accu6) {  return Pacioli._base_list_loop_list(
lcl__c_accu6, 
function (lcl__c_accu5, lcl_t) {  return (function (lcl_cons) {  return (function (lcl_prod) {  return ((Pacioli._base_base_not_equal(
lcl_cons, 
Pacioli._base_list_empty_list(
)) ? true : Pacioli._base_base_not_equal(
lcl_prod, 
Pacioli._base_list_empty_list(
)) ) ? Pacioli._base_system__add_mut(
lcl__c_accu5, 
Pacioli._base_base_tuple(
lcl_t, 
lcl_cons, 
lcl_prod)) : lcl__c_accu5 );})(
(lcl_arrows)(
lcl_P, 
lcl_t));})(
(lcl_arrows)(
lcl_C, 
lcl_t));}, 
Pacioli._petri_net_petri_net_petri_net_transitions(
lcl_net));})(
Pacioli._base_list_empty_list(
));})(
function (lcl_A, lcl_t) {  return (function (lcl__c_accu4) {  return Pacioli._base_list_loop_list(
lcl__c_accu4, 
function (lcl__c_accu3, lcl_p) {  return (function (lcl_val) {  return (Pacioli._base_matrix_greater(
lcl_val, 
Pacioli._const(0)) ? Pacioli._base_system__add_mut(
lcl__c_accu3, 
Pacioli._base_base_tuple(
lcl_p, 
lcl_val)) : lcl__c_accu3 );})(
Pacioli._base_matrix_get_num(
lcl_A, 
lcl_p, 
lcl_t));}, 
Pacioli._petri_net_petri_net_petri_net_places(
lcl_net));})(
Pacioli._base_list_empty_list(
));});})(
Pacioli._petri_net_petri_net_petri_net_post(
lcl_net));})(
Pacioli._petri_net_petri_net_petri_net_pre(
lcl_net));
}

Pacioli._standard_string_join_strings = function (lcl_items, lcl_seperator) {
return (Pacioli._base_base_equal(
lcl_items, 
Pacioli._base_list_empty_list(
)) ? "" : Pacioli._base_list_fold_list(
function (lcl_x, lcl_y) {  return Pacioli._base_string_concatenate(
lcl_x, 
Pacioli._base_string_concatenate(
lcl_seperator, 
lcl_y));}, 
lcl_items) );
}

Pacioli.net_behavior_print_transition = function (lcl_t, lcl_cons, lcl_prod) {
return (function (lcl_text) {  return (() => {
Pacioli._standard_misc_printf(
"Transition %s consumes", 
lcl_t)
Pacioli._base_io_print(
(lcl_text)(
lcl_cons))
Pacioli._base_io_print(
"and produces")
Pacioli._base_io_print(
(lcl_text)(
lcl_prod))

})();})(
function (lcl_x) {  return (Pacioli._base_base_equal(
lcl_x, 
Pacioli._base_list_empty_list(
)) ? "  nothing" : Pacioli._standard_string_join_strings(
(function (lcl__c_accu9) {  return Pacioli._base_list_loop_list(
lcl__c_accu9, 
function (lcl__c_accu7, lcl__c_tup8) {  return Pacioli._base_base_apply(
function (lcl_p, lcl_v) {  return (function (lcl_txt) {  return Pacioli._base_system__add_mut(
lcl__c_accu7, 
lcl_txt);})(
Pacioli._base_string_format(
"  %d from %s", 
lcl_v, 
lcl_p));}, 
lcl__c_tup8);}, 
lcl_x);})(
Pacioli._base_list_empty_list(
)), 
"\n") );});
}

Pacioli.net_behavior_print_net_structure = function (lcl_net) {
return (() => {
Pacioli._base_io_print(
"Petri net with places")
Pacioli._standard_misc_printf(
"  %s", 
Pacioli._base_matrix_row_domain(
Pacioli._petri_net_petri_net_petri_net_pre(
lcl_net)))
Pacioli._base_io_print(
"and transitions")
Pacioli._standard_misc_printf(
"  %s", 
Pacioli._base_matrix_column_domain(
Pacioli._petri_net_petri_net_petri_net_pre(
lcl_net)))
for (let lcl_transition of Pacioli.net_behavior_graph(
lcl_net).items) {
Pacioli._base_base_apply(
Pacioli.fetchValue('net_behavior', 'print_transition'), 
lcl_transition)

}

})();
}

Pacioli._petri_net_petri_net_petri_net_flow = function (lcl_net) {
return Pacioli._base_matrix_minus(
Pacioli._petri_net_petri_net_petri_net_post(
lcl_net), 
Pacioli._petri_net_petri_net_petri_net_pre(
lcl_net));
}

Pacioli._petri_net_petri_net_petri_net_marking = function (lcl_record) {
return Pacioli._base_base_apply(
function (lcl_pre, lcl_post, lcl_marking) {  return lcl_marking;}, 
lcl_record);
}

Pacioli._petri_net_petri_net_make_petri_net = function (lcl_pre, lcl_post, lcl_marking) {
return Pacioli._base_base_tuple(
lcl_pre, 
lcl_post, 
lcl_marking);
}

Pacioli._petri_net_petri_net_fire_petri_net = function (lcl_net, lcl_amount) {
return Pacioli._petri_net_petri_net_make_petri_net(
Pacioli._petri_net_petri_net_petri_net_pre(
lcl_net), 
Pacioli._petri_net_petri_net_petri_net_post(
lcl_net), 
Pacioli._base_matrix_sum(
Pacioli._petri_net_petri_net_petri_net_marking(
lcl_net), 
Pacioli._base_matrix_mmult(
Pacioli._petri_net_petri_net_petri_net_flow(
lcl_net), 
lcl_amount)));
}

Pacioli.net_behavior_print_firing = function (lcl_net, lcl_firing, lcl_count) {
return (function (lcl_enabled) {  return (() => {
Pacioli._standard_misc_printf(
"Firing %s\nleads to state", 
Pacioli._standard_string_join_strings(
lcl_enabled, 
", and "))
Pacioli._standard_misc_printf(
"%d", 
Pacioli._petri_net_petri_net_petri_net_marking(
lcl_net))

})();})(
(function (lcl__c_accu11) {  return Pacioli._base_list_loop_list(
lcl__c_accu11, 
function (lcl__c_accu10, lcl_t) {  return (function (lcl_val) {  return (Pacioli._base_matrix_greater(
lcl_val, 
Pacioli._const(0)) ? Pacioli._base_system__add_mut(
lcl__c_accu10, 
Pacioli._base_string_format(
"\n  transition %s %d times", 
lcl_t, 
lcl_val)) : lcl__c_accu10 );})(
Pacioli._base_matrix_get_num(
lcl_firing, 
lcl_t, 
Pacioli.fetchValue('_base_matrix', '_')));}, 
Pacioli._petri_net_petri_net_petri_net_transitions(
lcl_net));})(
Pacioli._base_list_empty_list(
)));
}

Pacioli._petri_net_petri_net_petri_net_enabled = function (lcl_net, lcl_amount) {
return Pacioli._base_matrix_less_eq(
Pacioli._base_matrix_mmult(
Pacioli._petri_net_petri_net_petri_net_pre(
lcl_net), 
lcl_amount), 
Pacioli._petri_net_petri_net_petri_net_marking(
lcl_net));
}

Pacioli.net_behavior_run_petri_net_trace_aux = function (lcl_net, lcl_trace, lcl_verbose) {
return ((lcl_net) => {
let lcl_valid;
let lcl_fired;
let lcl_count;
let lcl_not_fired;
if (lcl_verbose) {
Pacioli._standard_misc_printf(
"Running Petri net with initial state\n%d", 
Pacioli._petri_net_petri_net_petri_net_marking(
lcl_net))

}
lcl_valid = true;
lcl_count = Pacioli._const(0);
lcl_fired = Pacioli._base_matrix_scale(
Pacioli._const(0), 
Pacioli._petri_net_petri_net_transition_unit(
lcl_net));
lcl_not_fired = Pacioli._base_matrix_scale(
Pacioli._const(0), 
Pacioli._petri_net_petri_net_transition_unit(
lcl_net));
for (let lcl_v of lcl_trace.items) {
if (lcl_verbose) {
Pacioli._standard_misc_printf(
"\n--- Step %d ---\n", 
lcl_count)

}
if ((lcl_valid ? Pacioli._petri_net_petri_net_petri_net_enabled(
lcl_net, 
lcl_v) : false )) {
lcl_net = Pacioli._petri_net_petri_net_fire_petri_net(
lcl_net, 
lcl_v);
if (lcl_verbose) {
Pacioli.net_behavior_print_firing(
lcl_net, 
lcl_v, 
lcl_count)

}
lcl_fired = Pacioli._base_matrix_sum(
lcl_fired, 
lcl_v);
lcl_count = Pacioli._base_matrix_sum(
lcl_count, 
Pacioli._const(1));

} else {
if ((lcl_verbose ? lcl_valid : false )) {
Pacioli._standard_misc_printf(
"HALT!")

}
lcl_valid = false;
lcl_not_fired = Pacioli._base_matrix_sum(
lcl_not_fired, 
lcl_v);

}

}
return Pacioli._base_base_tuple(
lcl_net, 
lcl_valid, 
lcl_count, 
lcl_fired, 
lcl_not_fired);


})(lcl_net);
}

Pacioli._standard_misc__list_sum = function (lcl_x) {
return Pacioli._base_list_fold_list(
Pacioli.fetchValue('_base_matrix', 'sum'), 
lcl_x);
}

Pacioli.net_behavior_parallel_trace = function (lcl_xs) {
return (function (lcl__c_accu13) {  return Pacioli._base_list_loop_list(
lcl__c_accu13, 
function (lcl__c_accu12, lcl_x) {  return Pacioli._base_system__add_mut(
lcl__c_accu12, 
Pacioli._standard_misc__list_sum(
(function (lcl__c_accu15) {  return Pacioli._base_list_loop_list(
lcl__c_accu15, 
function (lcl__c_accu14, lcl_f) {  return Pacioli._base_system__add_mut(
lcl__c_accu14, 
lcl_f);}, 
Pacioli.net_behavior_trace(
lcl_x));})(
Pacioli._base_list_empty_list(
))));}, 
lcl_xs);})(
Pacioli._base_list_empty_list(
));
}

Pacioli._random_random_random_nat = function (lcl_n) {
return Pacioli._base_matrix_floor(
Pacioli._base_matrix_multiply(
lcl_n, 
Pacioli._base_matrix_random(
)));
}

Pacioli._random_random_pick = function (lcl_xs) {
return Pacioli._base_list_nth(
Pacioli._random_random_random_nat(
Pacioli._base_list_list_size(
lcl_xs)), 
lcl_xs);
}

Pacioli.net_behavior_enabled_transitions = function (lcl_net) {
return (function (lcl__c_accu17) {  return Pacioli._base_list_loop_list(
lcl__c_accu17, 
function (lcl__c_accu16, lcl_t) {  return (function (lcl_vec) {  return (Pacioli._petri_net_petri_net_petri_net_enabled(
lcl_net, 
lcl_vec) ? Pacioli._base_system__add_mut(
lcl__c_accu16, 
lcl_t) : lcl__c_accu16 );})(
Pacioli._standard_matrix_delta(
lcl_t));}, 
Pacioli._petri_net_petri_net_petri_net_transitions(
lcl_net));})(
Pacioli._base_list_empty_list(
));
}

Pacioli.net_behavior_simple_trace = function (lcl_events) {
return (function (lcl__c_accu19) {  return Pacioli._base_list_loop_list(
lcl__c_accu19, 
function (lcl__c_accu18, lcl_transition) {  return Pacioli._base_system__add_mut(
lcl__c_accu18, 
Pacioli._standard_matrix_delta(
lcl_transition));}, 
lcl_events);})(
Pacioli._base_list_empty_list(
));
}

Pacioli.net_behavior_run_petri_net_mini_max = function (lcl_net, lcl_maximizing, lcl_evaluation) {
return (() => {
let lcl_score;
let lcl_best_score;
let lcl_best_trace;
let lcl_trace;
let lcl_marking;
let lcl_enabled;
lcl_marking = Pacioli._petri_net_petri_net_petri_net_marking(
lcl_net);
lcl_enabled = Pacioli.net_behavior_simple_trace(
Pacioli.net_behavior_enabled_transitions(
lcl_net));
if (Pacioli._base_base_equal(
lcl_enabled, 
Pacioli._base_list_empty_list(
))) {
return Pacioli._base_base_tuple(
(lcl_evaluation)(
lcl_marking, 
lcl_maximizing), 
Pacioli._base_list_empty_list(
));


} else {
[lcl_best_score,lcl_best_trace] = Pacioli.net_behavior_run_petri_net_mini_max(
Pacioli._petri_net_petri_net_fire_petri_net(
lcl_net, 
Pacioli._base_list_head(
lcl_enabled)), 
Pacioli._base_base_not(
lcl_maximizing), 
lcl_evaluation).items;

for (let lcl_firing of Pacioli._base_list_tail(
lcl_enabled).items) {
[lcl_score,lcl_trace] = Pacioli.net_behavior_run_petri_net_mini_max(
Pacioli._petri_net_petri_net_fire_petri_net(
lcl_net, 
lcl_firing), 
Pacioli._base_base_not(
lcl_maximizing), 
lcl_evaluation).items;

if (((lcl_maximizing ? Pacioli._base_matrix_greater(
lcl_score, 
lcl_best_score) : false ) ? true : (Pacioli._base_base_not(
lcl_maximizing) ? Pacioli._base_matrix_less(
lcl_score, 
lcl_best_score) : false ) )) {
lcl_best_score = lcl_score;
lcl_best_trace = lcl_trace;

}

}
return Pacioli._base_base_tuple(
lcl_best_score, 
lcl_best_trace);


}

})();
}

Pacioli.net_behavior_run_petri_net_trace = function (lcl_net, lcl_trace) {
return Pacioli.net_behavior_run_petri_net_trace_aux(
lcl_net, 
lcl_trace, 
false);
}

Pacioli.net_behavior_run_petri_net_trace_verbose = function (lcl_net, lcl_trace) {
return Pacioli.net_behavior_run_petri_net_trace_aux(
lcl_net, 
lcl_trace, 
true);
}

Pacioli.net_behavior_run_petri_net_random = function (lcl_net, lcl_n) {
return ((lcl_net) => {
let lcl_todo;
let lcl_total;
let lcl_firing;
let lcl_available;
let lcl_i;
let lcl_m;
lcl_m = Pacioli._base_matrix_expt(
Pacioli._const(10), 
Pacioli._base_matrix_minus(
Pacioli._base_matrix_ceiling(
Pacioli._base_matrix_log(
lcl_n, 
Pacioli._const(10))), 
Pacioli._const(1)));
lcl_todo = Pacioli.net_behavior_simple_trace(
Pacioli.net_behavior_enabled_transitions(
lcl_net));
lcl_i = Pacioli._const(0);
lcl_available = Pacioli._const(0);
lcl_total = Pacioli._base_matrix_scale(
Pacioli._const(0), 
Pacioli._petri_net_petri_net_transition_unit(
lcl_net));
while ((Pacioli._base_base_not_equal(
lcl_todo, 
Pacioli._base_list_empty_list(
)) ? Pacioli._base_matrix_less(
lcl_i, 
lcl_n) : false )) {
Pacioli._standard_misc_printf(
"\n--- Step %d ---\n", 
lcl_i)
lcl_available = Pacioli._base_matrix_sum(
lcl_available, 
Pacioli._base_list_list_size(
lcl_todo));
lcl_firing = Pacioli._random_random_pick(
lcl_todo);
if (Pacioli._petri_net_petri_net_petri_net_enabled(
lcl_net, 
lcl_firing)) {
lcl_total = Pacioli._base_matrix_sum(
lcl_total, 
lcl_firing);
lcl_net = Pacioli._petri_net_petri_net_fire_petri_net(
lcl_net, 
lcl_firing);
if ((Pacioli._base_base_equal(
Pacioli._base_matrix_mod(
lcl_i, 
lcl_m), 
Pacioli._const(0)) ? true : true )) {
Pacioli.net_behavior_print_firing(
lcl_net, 
lcl_total, 
lcl_i)

}
lcl_todo = Pacioli.net_behavior_simple_trace(
Pacioli.net_behavior_enabled_transitions(
lcl_net));

} else {
Pacioli._standard_misc_printf(
"HALT!")
lcl_todo = Pacioli._base_list_empty_list(
);

}
lcl_i = Pacioli._base_matrix_sum(
lcl_i, 
Pacioli._const(1));

}

Pacioli._standard_misc_printf(
"\nAverage available transitions per step: %.1f", 
Pacioli._base_matrix_divide(
lcl_available, 
lcl_n))
return Pacioli._base_base_tuple(
false, 
Pacioli._petri_net_petri_net_petri_net_marking(
lcl_net), 
lcl_i, 
lcl_total);


})(lcl_net);
}

Pacioli.net_behavior_print_summary = function (lcl_outcome) {
return Pacioli._base_base_apply(
function (lcl_final_net, lcl_valid, lcl_count, lcl_fired, lcl_not_fired) {  return (() => {
Pacioli._standard_misc_printf(
"\nTrace is %s. Steps performed is %d. Final marking is%d", 
(lcl_valid ? "valid" : "invalid" ), 
lcl_count, 
Pacioli._petri_net_petri_net_petri_net_marking(
lcl_final_net))
Pacioli._standard_misc_printf(
"\nFired transitions%d", 
lcl_fired)
Pacioli._standard_misc_printf(
"\nNot fired transitions%d", 
lcl_not_fired)
Pacioli._standard_misc_printf(
"\nConsumed%d", 
Pacioli._base_matrix_mmult(
Pacioli._petri_net_petri_net_petri_net_pre(
lcl_final_net), 
lcl_fired))
Pacioli._standard_misc_printf(
"\nProduced%d", 
Pacioli._base_matrix_mmult(
Pacioli._petri_net_petri_net_petri_net_post(
lcl_final_net), 
lcl_fired))

})();}, 
lcl_outcome);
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
Pacioli.compute_sbase_radian = function () {
return {definition: Pacioli._dimnum(1, []), symbol: "rad"}

}
Pacioli.compute_sbase_token = function () {
return {symbol: "tkn"}
}

Pacioli.compute_index_net_Place = function () {
return Pacioli._index('index_net_Place', 'Place', Pacioli.tagList([ "p0","p1","p2" ]))
}

Pacioli.compute_index_net_Transition = function () {
return Pacioli._index('index_net_Transition', 'Transition', Pacioli.tagList([ "t0","t1","t2" ]))
}

Pacioli.compute_net_initial_state = function () {
return Pacioli._mat([[1,0,1],[2,0,1]], [['token',1]], ['index_net_Place'], [], [], []);
}

Pacioli.compute_net_pre = function () {
return Pacioli._mat([[0,1,1],[2,1,1],[0,2,1],[1,2,1]], [['token',1]], ['index_net_Place'], [], ['index_net_Transition'], []);
}

Pacioli.compute_net_post = function () {
return Pacioli._mat([[0,0,1],[0,1,1],[1,1,1],[0,2,1],[2,2,2]], [['token',1]], ['index_net_Place'], [], ['index_net_Transition'], []);
}

Pacioli.compute_net_test_net = function () {
return Pacioli._petri_net_petri_net_make_petri_net(
Pacioli.fetchValue('net', 'pre'), 
Pacioli.fetchValue('net', 'post'), 
Pacioli.fetchValue('net', 'initial_state'));
}

Pacioli.compute_net_my_trace = function () {
return Pacioli.net_behavior_parallel_trace(
Pacioli.tagList([Pacioli.tagList([Pacioli._base_base_tuple(
Pacioli._coords(0,3,[['t0','index_net_Transition']]), 
Pacioli._const(2))]), 
Pacioli.tagList([Pacioli._base_base_tuple(
Pacioli._coords(1,3,[['t1','index_net_Transition']]), 
Pacioli._const(1)), 
Pacioli._base_base_tuple(
Pacioli._coords(2,3,[['t2','index_net_Transition']]), 
Pacioli._const(1))]), 
Pacioli.tagList([Pacioli._base_base_tuple(
Pacioli._coords(1,3,[['t1','index_net_Transition']]), 
Pacioli._const(2))])]));
}
