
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

Pacioli._petri_net_petri_net_make_petri_net = function (lcl_pre, lcl_post, lcl_marking) {
return Pacioli._base_base_tuple(
lcl_pre, 
lcl_post, 
lcl_marking);
}

Pacioli._petri_net_petri_net_petri_net_marking = function (lcl_record) {
return Pacioli._base_base_apply(
function (lcl_pre, lcl_post, lcl_marking) {  return lcl_marking;}, 
lcl_record);
}

Pacioli._petri_net_petri_net_petri_net_pre = function (lcl_record) {
return Pacioli._base_base_apply(
function (lcl_pre, lcl_post, lcl_marking) {  return lcl_pre;}, 
lcl_record);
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

Pacioli._petri_net_petri_net_petri_net_transitions = function (lcl_net) {
return Pacioli._base_matrix_column_domain(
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

Pacioli._standard_misc_printf = function (...varargs) {
const lcl_args = Pacioli.tagList(varargs);return Pacioli._base_io_print(
Pacioli._base_base_apply(
Pacioli.fetchValue('_base_string', 'format'), 
lcl_args));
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
(function (lcl__c_accu1) {  return Pacioli._base_list_loop_list(
lcl__c_accu1, 
function (lcl__c_accu0, lcl_t) {  return (function (lcl_val) {  return (Pacioli._base_matrix_greater(
lcl_val, 
Pacioli._const(0)) ? Pacioli._base_system__add_mut(
lcl__c_accu0, 
Pacioli._base_string_format(
"\n  transition %s %d times", 
lcl_t, 
lcl_val)) : lcl__c_accu0 );})(
Pacioli._base_matrix_get_num(
lcl_firing, 
lcl_t, 
Pacioli.fetchValue('_base_matrix', '_')));}, 
Pacioli._petri_net_petri_net_petri_net_transitions(
lcl_net));})(
Pacioli._base_list_empty_list(
)));
}

Pacioli._fourier_motzkin_quad_quad_neg_count = function (lcl_quad) {
return Pacioli._base_base_apply(
function (lcl_v, lcl__15, lcl__16, lcl__17) {  return Pacioli._base_matrix_negative_support(
lcl_v);}, 
lcl_quad);
}

Pacioli._standard_misc__list_sum = function (lcl_x) {
return Pacioli._base_list_fold_list(
Pacioli.fetchValue('_base_matrix', 'sum'), 
lcl_x);
}

Pacioli._fourier_motzkin_quad_quad_pos_count = function (lcl_quad) {
return Pacioli._base_base_apply(
function (lcl_v, lcl__12, lcl__13, lcl__14) {  return Pacioli._base_matrix_positive_support(
lcl_v);}, 
lcl_quad);
}

Pacioli._fourier_motzkin_fourier_motzkin_find_seq = function (lcl_quads, lcl_rows) {
return (() => {
let lcl_p;
let lcl_nu;
let lcl_pi;
let lcl_i;
let lcl_j;
let lcl_n;
lcl_pi = Pacioli._standard_misc__list_sum(
(function (lcl__c_accu3) {  return Pacioli._base_list_loop_list(
lcl__c_accu3, 
function (lcl__c_accu2, lcl_q) {  return Pacioli._base_system__add_mut(
lcl__c_accu2, 
Pacioli._fourier_motzkin_quad_quad_pos_count(
lcl_q));}, 
lcl_quads);})(
Pacioli._base_list_empty_list(
)));
lcl_nu = Pacioli._standard_misc__list_sum(
(function (lcl__c_accu5) {  return Pacioli._base_list_loop_list(
lcl__c_accu5, 
function (lcl__c_accu4, lcl_q) {  return Pacioli._base_system__add_mut(
lcl__c_accu4, 
Pacioli._fourier_motzkin_quad_quad_neg_count(
lcl_q));}, 
lcl_quads);})(
Pacioli._base_list_empty_list(
)));
lcl_i = Pacioli._const(0);
lcl_n = Pacioli._base_list_list_size(
lcl_rows);
lcl_j = Pacioli._base_matrix_negative(
Pacioli._const(1));
while ((Pacioli._base_base_not_equal(
lcl_i, 
lcl_n) ? Pacioli._base_matrix_less(
lcl_j, 
Pacioli._const(0)) : false )) {
lcl_p = Pacioli._base_list_nth(
lcl_i, 
lcl_rows);
if ((Pacioli._base_base_equal(
Pacioli._base_matrix_get(
lcl_pi, 
lcl_p, 
Pacioli.fetchValue('_base_matrix', '_')), 
Pacioli._const(1)) ? Pacioli._base_base_equal(
Pacioli._base_matrix_get(
lcl_nu, 
lcl_p, 
Pacioli.fetchValue('_base_matrix', '_')), 
Pacioli._const(1)) : false )) {
lcl_j = lcl_i;

}
lcl_i = Pacioli._base_matrix_sum(
lcl_i, 
Pacioli._const(1));

}

return lcl_j;


})();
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

Pacioli.net_behavior_graph = function (lcl_net) {
return (function (lcl_C) {  return (function (lcl_P) {  return (function (lcl_arrows) {  return (function (lcl__c_accu9) {  return Pacioli._base_list_loop_list(
lcl__c_accu9, 
function (lcl__c_accu8, lcl_t) {  return (function (lcl_cons) {  return (function (lcl_prod) {  return ((Pacioli._base_base_not_equal(
lcl_cons, 
Pacioli._base_list_empty_list(
)) ? true : Pacioli._base_base_not_equal(
lcl_prod, 
Pacioli._base_list_empty_list(
)) ) ? Pacioli._base_system__add_mut(
lcl__c_accu8, 
Pacioli._base_base_tuple(
lcl_t, 
lcl_cons, 
lcl_prod)) : lcl__c_accu8 );})(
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
function (lcl_A, lcl_t) {  return (function (lcl__c_accu7) {  return Pacioli._base_list_loop_list(
lcl__c_accu7, 
function (lcl__c_accu6, lcl_p) {  return (function (lcl_val) {  return (Pacioli._base_matrix_greater(
lcl_val, 
Pacioli._const(0)) ? Pacioli._base_system__add_mut(
lcl__c_accu6, 
Pacioli._base_base_tuple(
lcl_p, 
lcl_val)) : lcl__c_accu6 );})(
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
(function (lcl__c_accu12) {  return Pacioli._base_list_loop_list(
lcl__c_accu12, 
function (lcl__c_accu10, lcl__c_tup11) {  return Pacioli._base_base_apply(
function (lcl_p, lcl_v) {  return (function (lcl_txt) {  return Pacioli._base_system__add_mut(
lcl__c_accu10, 
lcl_txt);})(
Pacioli._base_string_format(
"  %d from %s", 
lcl_v, 
lcl_p));}, 
lcl__c_tup11);}, 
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

Pacioli._petri_net_petri_net_transition_unit = function (lcl_net) {
return Pacioli._base_matrix_column_unit(
Pacioli._petri_net_petri_net_petri_net_pre(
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

Pacioli.net_behavior_run_petri_net_trace = function (lcl_net, lcl_trace) {
return Pacioli.net_behavior_run_petri_net_trace_aux(
lcl_net, 
lcl_trace, 
false);
}

Pacioli._standard_misc__list_gcd = function (lcl_x) {
return Pacioli._base_list_fold_list(
Pacioli.fetchValue('_base_matrix', 'gcd'), 
lcl_x);
}

Pacioli._fourier_motzkin_quad_quad_gcd = function (lcl_quad) {
return Pacioli._base_base_apply(
function (lcl_v, lcl_w, lcl__10, lcl__11) {  return Pacioli._base_matrix_gcd(
Pacioli._standard_misc__list_gcd(
(function (lcl__c_accu14) {  return Pacioli._base_list_loop_list(
lcl__c_accu14, 
function (lcl__c_accu13, lcl_i) {  return Pacioli._base_system__add_mut(
lcl__c_accu13, 
Pacioli._base_matrix_get_num(
lcl_v, 
lcl_i, 
Pacioli.fetchValue('_base_matrix', '_')));}, 
Pacioli._base_matrix_row_domain(
lcl_v));})(
Pacioli._base_list_empty_list(
))), 
Pacioli._standard_misc__list_gcd(
(function (lcl__c_accu16) {  return Pacioli._base_list_loop_list(
lcl__c_accu16, 
function (lcl__c_accu15, lcl_i) {  return Pacioli._base_system__add_mut(
lcl__c_accu15, 
Pacioli._base_matrix_get_num(
lcl_w, 
lcl_i, 
Pacioli.fetchValue('_base_matrix', '_')));}, 
Pacioli._base_matrix_row_domain(
lcl_w));})(
Pacioli._base_list_empty_list(
))));}, 
lcl_quad);
}

Pacioli._fourier_motzkin_quad_initial_quad = function (lcl_v, lcl_w) {
return Pacioli._base_base_tuple(
lcl_v, 
lcl_w, 
Pacioli._base_matrix_support(
lcl_v), 
Pacioli._base_matrix_support(
lcl_w));
}

Pacioli.net_behavior_trace = function (lcl_events) {
return (function (lcl__c_accu19) {  return Pacioli._base_list_loop_list(
lcl__c_accu19, 
function (lcl__c_accu17, lcl__c_tup18) {  return Pacioli._base_base_apply(
function (lcl_transition, lcl_amount) {  return Pacioli._base_system__add_mut(
lcl__c_accu17, 
Pacioli._base_matrix_scale(
lcl_amount, 
Pacioli._standard_matrix_delta(
lcl_transition)));}, 
lcl__c_tup18);}, 
lcl_events);})(
Pacioli._base_list_empty_list(
));
}

Pacioli.net_behavior_parallel_trace = function (lcl_xs) {
return (function (lcl__c_accu21) {  return Pacioli._base_list_loop_list(
lcl__c_accu21, 
function (lcl__c_accu20, lcl_x) {  return Pacioli._base_system__add_mut(
lcl__c_accu20, 
Pacioli._standard_misc__list_sum(
(function (lcl__c_accu23) {  return Pacioli._base_list_loop_list(
lcl__c_accu23, 
function (lcl__c_accu22, lcl_f) {  return Pacioli._base_system__add_mut(
lcl__c_accu22, 
lcl_f);}, 
Pacioli.net_behavior_trace(
lcl_x));})(
Pacioli._base_list_empty_list(
))));}, 
lcl_xs);})(
Pacioli._base_list_empty_list(
));
}

Pacioli._standard_list_remove_nth = function (lcl_n, lcl_list) {
return (() => {
let lcl_result;
let lcl_size;
let lcl_i;
lcl_result = Pacioli._base_list_empty_list(
);
lcl_i = Pacioli._const(0);
lcl_size = Pacioli._base_list_list_size(
lcl_list);
while (Pacioli._base_base_not_equal(
lcl_i, 
lcl_size)) {
if (Pacioli._base_base_not_equal(
lcl_i, 
lcl_n)) {
lcl_result = Pacioli._base_system__add_mut(
lcl_result, 
Pacioli._base_list_nth(
lcl_i, 
lcl_list));

}
lcl_i = Pacioli._base_matrix_sum(
lcl_i, 
Pacioli._const(1));

}

return lcl_result;


})();
}

Pacioli._fourier_motzkin_quad_quad_right = function (lcl_record) {
return Pacioli._base_base_apply(
function (lcl_left, lcl_right, lcl_left_support, lcl_right_support) {  return lcl_right;}, 
lcl_record);
}

Pacioli._standard_matrix_columns = function (lcl_matrix) {
return (function (lcl__c_accu25) {  return Pacioli._base_list_loop_list(
lcl__c_accu25, 
function (lcl__c_accu24, lcl_j) {  return Pacioli._base_system__add_mut(
lcl__c_accu24, 
Pacioli._base_matrix_column(
lcl_matrix, 
lcl_j));}, 
Pacioli._base_matrix_column_domain(
lcl_matrix));})(
Pacioli._base_list_empty_list(
));
}

Pacioli._fourier_motzkin_quad_scale_quad_down = function (lcl_quad, lcl_c) {
return Pacioli._base_base_apply(
function (lcl_v, lcl_w, lcl_sv, lcl_sw) {  return (function (lcl_d) {  return Pacioli._base_base_tuple(
Pacioli._base_matrix_scale(
lcl_d, 
lcl_v), 
Pacioli._base_matrix_scale(
lcl_d, 
lcl_w), 
lcl_sv, 
lcl_sw);})(
Pacioli._base_matrix_divide(
Pacioli._const(1), 
lcl_c));}, 
lcl_quad);
}

Pacioli._fourier_motzkin_quad_canonical = function (lcl_quad) {
return Pacioli._fourier_motzkin_quad_scale_quad_down(
lcl_quad, 
Pacioli._fourier_motzkin_quad_quad_gcd(
lcl_quad));
}

Pacioli._fourier_motzkin_quad_quad_magnitude = function (lcl_quad, lcl_row) {
return Pacioli._base_base_apply(
function (lcl_v, lcl__7, lcl__8, lcl__9) {  return Pacioli._base_matrix_get_num(
lcl_v, 
lcl_row, 
Pacioli.fetchValue('_base_matrix', '_'));}, 
lcl_quad);
}

Pacioli._fourier_motzkin_quad_combine_quads = function (lcl_a, lcl_q, lcl_b, lcl_r) {
return Pacioli._base_base_apply(
function (lcl_q1, lcl_q2, lcl__20, lcl__21) {  return Pacioli._base_base_apply(
function (lcl_r1, lcl_r2, lcl__18, lcl__19) {  return Pacioli._fourier_motzkin_quad_initial_quad(
Pacioli._base_matrix_sum(
Pacioli._base_matrix_scale(
lcl_a, 
lcl_q1), 
Pacioli._base_matrix_scale(
lcl_b, 
lcl_r1)), 
Pacioli._base_matrix_sum(
Pacioli._base_matrix_scale(
lcl_a, 
lcl_q2), 
Pacioli._base_matrix_scale(
lcl_b, 
lcl_r2)));}, 
lcl_r);}, 
lcl_q);
}

Pacioli._fourier_motzkin_quad_support_sub = function (lcl_q, lcl_r) {
return Pacioli._base_base_apply(
function (lcl__25, lcl__26, lcl__27, lcl_q4) {  return Pacioli._base_base_apply(
function (lcl__22, lcl__23, lcl__24, lcl_r4) {  return Pacioli._base_matrix_less_eq(
lcl_q4, 
lcl_r4);}, 
lcl_r);}, 
lcl_q);
}

Pacioli._fourier_motzkin_fourier_motzkin_insert_if_minimal = function (lcl_candidate, lcl_quads) {
return (() => {
let lcl_x;
let lcl_i;
let lcl_sub_found;
let lcl_n;
lcl_sub_found = false;
lcl_n = Pacioli._base_list_list_size(
lcl_quads);
lcl_i = Pacioli._const(0);
while ((Pacioli._base_base_not_equal(
lcl_i, 
lcl_n) ? Pacioli._base_base_not(
lcl_sub_found) : false )) {
lcl_x = Pacioli._base_list_nth(
lcl_i, 
lcl_quads);
if (Pacioli._fourier_motzkin_quad_support_sub(
lcl_x, 
lcl_candidate)) {
lcl_sub_found = true;

}
lcl_i = Pacioli._base_matrix_sum(
lcl_i, 
Pacioli._const(1));

}

return (lcl_sub_found ? lcl_quads : Pacioli._base_system__add_mut(
lcl_quads, 
lcl_candidate) );


})();
}

Pacioli._fourier_motzkin_fourier_motzkin_eliminate_fast = function (lcl_quads, lcl_row) {
return (() => {
let lcl_i;
let lcl_pos_size;
let lcl_j;
let lcl_k;
let lcl_l;
let lcl_m;
let lcl_n;
let lcl_neg;
let lcl_q;
let lcl_minimal;
let lcl_r;
let lcl_pos;
let lcl_tmp;
let lcl_alpha;
let lcl_neg_size;
let lcl_beta;
lcl_n = Pacioli._base_list_list_size(
lcl_quads);
lcl_i = Pacioli._const(0);
lcl_pos = Pacioli._base_list_empty_list(
);
lcl_neg = Pacioli._base_list_empty_list(
);
lcl_minimal = Pacioli._base_list_empty_list(
);
while (Pacioli._base_base_not_equal(
lcl_i, 
lcl_n)) {
lcl_q = Pacioli._base_list_nth(
lcl_i, 
lcl_quads);
lcl_m = Pacioli._fourier_motzkin_quad_quad_magnitude(
lcl_q, 
lcl_row);
if (Pacioli._base_matrix_less(
Pacioli._const(0), 
lcl_m)) {
lcl_pos = Pacioli._base_system__add_mut(
lcl_pos, 
lcl_i);

} else if (Pacioli._base_matrix_less(
lcl_m, 
Pacioli._const(0))) {
lcl_neg = Pacioli._base_system__add_mut(
lcl_neg, 
lcl_i);

} else {
lcl_minimal = Pacioli._base_system__add_mut(
lcl_minimal, 
lcl_q);

}
lcl_i = Pacioli._base_matrix_sum(
lcl_i, 
Pacioli._const(1));

}

lcl_pos_size = Pacioli._base_list_list_size(
lcl_pos);
lcl_neg_size = Pacioli._base_list_list_size(
lcl_neg);
lcl_k = Pacioli._const(0);
while (Pacioli._base_base_not_equal(
lcl_k, 
lcl_pos_size)) {
lcl_i = Pacioli._base_list_nth(
lcl_k, 
lcl_pos);
lcl_q = Pacioli._base_list_nth(
lcl_i, 
lcl_quads);
lcl_alpha = Pacioli._fourier_motzkin_quad_quad_magnitude(
lcl_q, 
lcl_row);
lcl_l = Pacioli._const(0);
while (Pacioli._base_base_not_equal(
lcl_l, 
lcl_neg_size)) {
lcl_j = Pacioli._base_list_nth(
lcl_l, 
lcl_neg);
lcl_r = Pacioli._base_list_nth(
lcl_j, 
lcl_quads);
lcl_beta = Pacioli._fourier_motzkin_quad_quad_magnitude(
lcl_r, 
lcl_row);
lcl_tmp = Pacioli._fourier_motzkin_quad_canonical(
Pacioli._fourier_motzkin_quad_combine_quads(
Pacioli._base_matrix_abs(
lcl_beta), 
lcl_q, 
Pacioli._base_matrix_abs(
lcl_alpha), 
lcl_r));
lcl_minimal = Pacioli._fourier_motzkin_fourier_motzkin_insert_if_minimal(
lcl_tmp, 
lcl_minimal);
lcl_l = Pacioli._base_matrix_sum(
lcl_l, 
Pacioli._const(1));

}

lcl_k = Pacioli._base_matrix_sum(
lcl_k, 
Pacioli._const(1));

}

return lcl_minimal;


})();
}

Pacioli._fourier_motzkin_fourier_motzkin_fourier_motzkin_fast = function (lcl_matrix) {
return (() => {
let lcl_quads;
let lcl_prod;
let lcl_optimal;
let lcl_best_prod;
let lcl_nu;
let lcl_i;
let lcl_nu_0;
let lcl_nu_p;
let lcl_rows;
let lcl_chosen;
let lcl_p;
let lcl_size;
let lcl_pi;
let lcl_choice;
let lcl_pi_p;
let lcl_pi_0;
lcl_rows = Pacioli._base_matrix_row_domain(
lcl_matrix);
lcl_quads = (function (lcl__c_accu28) {  return Pacioli._base_list_loop_list(
lcl__c_accu28, 
function (lcl__c_accu26, lcl__c_tup27) {  return Pacioli._base_base_apply(
function (lcl_v, lcl_w) {  return Pacioli._base_system__add_mut(
lcl__c_accu26, 
Pacioli._fourier_motzkin_quad_initial_quad(
lcl_v, 
lcl_w));}, 
lcl__c_tup27);}, 
Pacioli._base_list_zip(
Pacioli._standard_matrix_columns(
lcl_matrix), 
Pacioli._standard_matrix_columns(
Pacioli._base_matrix_right_identity(
lcl_matrix))));})(
Pacioli._base_list_empty_list(
));
lcl_i = Pacioli._fourier_motzkin_fourier_motzkin_find_seq(
lcl_quads, 
lcl_rows);
while (Pacioli._base_matrix_less_eq(
Pacioli._const(0), 
lcl_i)) {
lcl_quads = Pacioli._fourier_motzkin_fourier_motzkin_eliminate_fast(
lcl_quads, 
Pacioli._base_list_nth(
lcl_i, 
lcl_rows));
lcl_rows = Pacioli._standard_list_remove_nth(
lcl_i, 
lcl_rows);
lcl_i = Pacioli._fourier_motzkin_fourier_motzkin_find_seq(
lcl_quads, 
lcl_rows);

}

while ((Pacioli._base_base_not_equal(
lcl_rows, 
Pacioli._base_list_empty_list(
)) ? Pacioli._base_base_not_equal(
lcl_quads, 
Pacioli._base_list_empty_list(
)) : false )) {
lcl_pi = Pacioli._standard_misc__list_sum(
(function (lcl__c_accu30) {  return Pacioli._base_list_loop_list(
lcl__c_accu30, 
function (lcl__c_accu29, lcl_q) {  return Pacioli._base_system__add_mut(
lcl__c_accu29, 
Pacioli._fourier_motzkin_quad_quad_pos_count(
lcl_q));}, 
lcl_quads);})(
Pacioli._base_list_empty_list(
)));
lcl_nu = Pacioli._standard_misc__list_sum(
(function (lcl__c_accu32) {  return Pacioli._base_list_loop_list(
lcl__c_accu32, 
function (lcl__c_accu31, lcl_q) {  return Pacioli._base_system__add_mut(
lcl__c_accu31, 
Pacioli._fourier_motzkin_quad_quad_neg_count(
lcl_q));}, 
lcl_quads);})(
Pacioli._base_list_empty_list(
)));
lcl_choice = Pacioli._const(0);
lcl_chosen = Pacioli._base_list_nth(
Pacioli._const(0), 
lcl_rows);
lcl_pi_0 = Pacioli._base_matrix_get(
lcl_pi, 
lcl_chosen, 
Pacioli.fetchValue('_base_matrix', '_'));
lcl_nu_0 = Pacioli._base_matrix_get(
lcl_nu, 
lcl_chosen, 
Pacioli.fetchValue('_base_matrix', '_'));
lcl_best_prod = Pacioli._base_matrix_multiply(
lcl_pi_0, 
lcl_nu_0);
lcl_optimal = Pacioli._base_matrix_less(
lcl_best_prod, 
Pacioli._base_matrix_sum(
lcl_pi_0, 
lcl_nu_0));
lcl_size = Pacioli._base_list_list_size(
lcl_rows);
lcl_i = Pacioli._const(1);
while ((Pacioli._base_base_not_equal(
lcl_i, 
lcl_size) ? Pacioli._base_base_not(
lcl_optimal) : false )) {
lcl_p = Pacioli._base_list_nth(
lcl_i, 
lcl_rows);
lcl_pi_p = Pacioli._base_matrix_get(
lcl_pi, 
lcl_p, 
Pacioli.fetchValue('_base_matrix', '_'));
lcl_nu_p = Pacioli._base_matrix_get(
lcl_nu, 
lcl_p, 
Pacioli.fetchValue('_base_matrix', '_'));
lcl_prod = Pacioli._base_matrix_multiply(
lcl_pi_p, 
lcl_nu_p);
if (Pacioli._base_matrix_less(
lcl_prod, 
Pacioli._base_matrix_sum(
lcl_pi_p, 
lcl_nu_p))) {
lcl_choice = lcl_i;
lcl_chosen = lcl_p;
lcl_optimal = true;

} else if (Pacioli._base_matrix_less(
lcl_prod, 
lcl_best_prod)) {
lcl_choice = lcl_i;
lcl_chosen = lcl_p;
lcl_best_prod = lcl_prod;

}
lcl_i = Pacioli._base_matrix_sum(
lcl_i, 
Pacioli._const(1));

}

lcl_quads = Pacioli._fourier_motzkin_fourier_motzkin_eliminate_fast(
lcl_quads, 
lcl_chosen);
lcl_rows = Pacioli._standard_list_remove_nth(
lcl_choice, 
lcl_rows);

}

return (function (lcl__c_accu34) {  return Pacioli._base_list_loop_list(
lcl__c_accu34, 
function (lcl__c_accu33, lcl_q) {  return Pacioli._base_system__add_mut(
lcl__c_accu33, 
Pacioli._fourier_motzkin_quad_quad_right(
lcl_q));}, 
lcl_quads);})(
Pacioli._base_list_empty_list(
));


})();
}

Pacioli._fourier_motzkin_fourier_motzkin_fourier_motzkin = function (lcl_matrix) {
return Pacioli._fourier_motzkin_fourier_motzkin_fourier_motzkin_fast(
lcl_matrix);
}

Pacioli.net_behavior_enabled_transitions = function (lcl_net) {
return (function (lcl__c_accu36) {  return Pacioli._base_list_loop_list(
lcl__c_accu36, 
function (lcl__c_accu35, lcl_t) {  return (function (lcl_vec) {  return (Pacioli._petri_net_petri_net_petri_net_enabled(
lcl_net, 
lcl_vec) ? Pacioli._base_system__add_mut(
lcl__c_accu35, 
lcl_t) : lcl__c_accu35 );})(
Pacioli._standard_matrix_delta(
lcl_t));}, 
Pacioli._petri_net_petri_net_petri_net_transitions(
lcl_net));})(
Pacioli._base_list_empty_list(
));
}

Pacioli.net_behavior_simple_trace = function (lcl_events) {
return (function (lcl__c_accu38) {  return Pacioli._base_list_loop_list(
lcl__c_accu38, 
function (lcl__c_accu37, lcl_transition) {  return Pacioli._base_system__add_mut(
lcl__c_accu37, 
Pacioli._standard_matrix_delta(
lcl_transition));}, 
lcl_events);})(
Pacioli._base_list_empty_list(
));
}

Pacioli.net_behavior_run_petri_net_mini_max = function (lcl_net, lcl_maximizing, lcl_evaluation) {
return (() => {
let lcl_best_score;
let lcl_best_trace;
let lcl_score;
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

Pacioli.net_behavior_run_petri_net_random = function (lcl_net, lcl_n) {
return ((lcl_net) => {
let lcl_todo;
let lcl_total;
let lcl_available;
let lcl_firing;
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

Pacioli.net_behavior_run_petri_net_trace_verbose = function (lcl_net, lcl_trace) {
return Pacioli.net_behavior_run_petri_net_trace_aux(
lcl_net, 
lcl_trace, 
true);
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

Pacioli.compute_index_subtraction_game_GameState = function () {
return Pacioli._index('index_subtraction_game_GameState', 'GameState', Pacioli.tagList([ "pile","player_one_to_play","player_two_to_play" ]))
}
Pacioli.compute_sbase_token = function () {
return {symbol: "tkn"}
}
Pacioli.compute_sbase_object = function () {
return {symbol: "obj"}
}
Pacioli.compute_vbase_subtraction_game_GameState_unit = function() { return Pacioli._uvec('vbase_subtraction_game_GameState_unit','index_subtraction_game_GameState',[['pile', [['object',1]]], ['player_one_to_play', [['token',1]]], ['player_two_to_play', [['token',1]]]]); };

Pacioli.compute_index_subtraction_game_Move = function () {
return Pacioli._index('index_subtraction_game_Move', 'Move', Pacioli.tagList([ "player_one_take_one","player_one_take_two","player_one_take_three","player_two_take_one","player_two_take_two","player_two_take_three" ]))
}

Pacioli.compute_subtraction_game_claim_token_player_one = function () {
return Pacioli._mat([[1,0,1],[1,1,1],[1,2,1]], [], ['index_subtraction_game_GameState'], [['vbase_subtraction_game_GameState_unit',0,1]], ['index_subtraction_game_Move'], []);
}

Pacioli.compute_subtraction_game_take_from_pile_player_one = function () {
return Pacioli._mat([[0,0,1],[0,1,2],[0,2,3]], [], ['index_subtraction_game_GameState'], [['vbase_subtraction_game_GameState_unit',0,1]], ['index_subtraction_game_Move'], []);
}

Pacioli.compute_subtraction_game_claim_token_player_two = function () {
return Pacioli._mat([[2,3,1],[2,4,1],[2,5,1]], [], ['index_subtraction_game_GameState'], [['vbase_subtraction_game_GameState_unit',0,1]], ['index_subtraction_game_Move'], []);
}

Pacioli.compute_subtraction_game_release_token_player_two = function () {
return Pacioli._mat([[1,3,1],[1,4,1],[1,5,1]], [], ['index_subtraction_game_GameState'], [['vbase_subtraction_game_GameState_unit',0,1]], ['index_subtraction_game_Move'], []);
}

Pacioli.compute_subtraction_game_take_from_pile_player_two = function () {
return Pacioli._mat([[0,3,1],[0,4,2],[0,5,3]], [], ['index_subtraction_game_GameState'], [['vbase_subtraction_game_GameState_unit',0,1]], ['index_subtraction_game_Move'], []);
}

Pacioli.compute_subtraction_game_release_token_player_one = function () {
return Pacioli._mat([[2,0,1],[2,1,1],[2,2,1]], [], ['index_subtraction_game_GameState'], [['vbase_subtraction_game_GameState_unit',0,1]], ['index_subtraction_game_Move'], []);
}

Pacioli.subtraction_game_subtraction_game = function (lcl_n) {
return (function (lcl_initial_marking) {  return (function (lcl_pile_consume) {  return (function (lcl_token_produce) {  return (function (lcl_token_consume) {  return Pacioli._petri_net_petri_net_make_petri_net(
Pacioli._base_matrix_sum(
lcl_pile_consume, 
lcl_token_consume), 
lcl_token_produce, 
Pacioli._base_matrix_multiply(
lcl_initial_marking, 
Pacioli._unitmat([], ['index_subtraction_game_GameState'], [['vbase_subtraction_game_GameState_unit',0,1]], [], [])));})(
Pacioli._base_matrix_sum(
Pacioli.fetchValue('subtraction_game', 'claim_token_player_one'), 
Pacioli.fetchValue('subtraction_game', 'claim_token_player_two')));})(
Pacioli._base_matrix_sum(
Pacioli.fetchValue('subtraction_game', 'release_token_player_one'), 
Pacioli.fetchValue('subtraction_game', 'release_token_player_two')));})(
Pacioli._base_matrix_sum(
Pacioli.fetchValue('subtraction_game', 'take_from_pile_player_one'), 
Pacioli.fetchValue('subtraction_game', 'take_from_pile_player_two')));})(
Pacioli._base_matrix_sum(
Pacioli._base_matrix_scale(
lcl_n, 
Pacioli._standard_matrix_delta(
Pacioli._coords(0,3,[['pile','index_subtraction_game_GameState']]))), 
Pacioli._standard_matrix_delta(
Pacioli._coords(1,3,[['player_one_to_play','index_subtraction_game_GameState']]))));
}

Pacioli.subtraction_game_example_random_run = function () {
return (() => {
let lcl__;
Pacioli._base_io_print(
"\nRunning random transitions")
Pacioli._base_io_print(
"==========================")
lcl__ = Pacioli.net_behavior_run_petri_net_random(
Pacioli.subtraction_game_subtraction_game(
Pacioli._const(10)), 
Pacioli._const(10));

})();
}

Pacioli.subtraction_game_run_subtraction_game_mini_max = function (lcl_n) {
return (function (lcl_evaluation) {  return Pacioli._base_base_apply(
function (lcl_score, lcl_trace) {  return (Pacioli._base_matrix_greater(
lcl_score, 
Pacioli._const(0)) ? "player 1" : "player 2" );}, 
Pacioli.net_behavior_run_petri_net_mini_max(
Pacioli.subtraction_game_subtraction_game(
lcl_n), 
true, 
lcl_evaluation));})(
function (lcl_marking, lcl_maximizing) {  return (lcl_maximizing ? Pacioli._const(1) : Pacioli._base_matrix_negative(
Pacioli._const(1)) );});
}

Pacioli.subtraction_game_mini_max_test = function () {
return (() => {
Pacioli._base_io_print(
"\nSubtraction game test")
Pacioli._base_io_print(
"=====================\n")
Pacioli._base_io_print(
"Pile   Winner")
Pacioli._base_io_print(
"---------------")
for (let lcl_i of Pacioli._base_list_naturals(
Pacioli._const(15)).items) {
Pacioli._standard_misc_printf(
"%4d   %s", 
lcl_i, 
Pacioli.subtraction_game_run_subtraction_game_mini_max(
lcl_i))

}

})();
}

Pacioli.compute_subtraction_game_valid_game_moves = function () {
return Pacioli.tagList([Pacioli._coords(0,6,[['player_one_take_one','index_subtraction_game_Move']]), 
Pacioli._coords(4,6,[['player_two_take_two','index_subtraction_game_Move']]), 
Pacioli._coords(0,6,[['player_one_take_one','index_subtraction_game_Move']]), 
Pacioli._coords(5,6,[['player_two_take_three','index_subtraction_game_Move']]), 
Pacioli._coords(1,6,[['player_one_take_two','index_subtraction_game_Move']]), 
Pacioli._coords(3,6,[['player_two_take_one','index_subtraction_game_Move']])]);
}

Pacioli.compute_subtraction_game_invalid_game_moves = function () {
return Pacioli.tagList([Pacioli._coords(0,6,[['player_one_take_one','index_subtraction_game_Move']]), 
Pacioli._coords(0,6,[['player_one_take_one','index_subtraction_game_Move']])]);
}

Pacioli.subtraction_game_run_subtraction_game = function (lcl_net, lcl_moves) {
return (() => {
let lcl_valid;
let lcl_player_one_wins;
let lcl_trace;
let lcl_final_net;
let lcl_count;
let lcl__;
Pacioli._base_io_print(
"\nRunning subtraction game\n")
lcl_trace = (function (lcl__c_accu40) {  return Pacioli._base_list_loop_list(
lcl__c_accu40, 
function (lcl__c_accu39, lcl_m) {  return Pacioli._base_system__add_mut(
lcl__c_accu39, 
Pacioli._standard_matrix_delta(
lcl_m));}, 
lcl_moves);})(
Pacioli._base_list_empty_list(
));
[lcl_final_net,lcl_valid,lcl_count,lcl__,lcl__] = Pacioli.net_behavior_run_petri_net_trace_verbose(
lcl_net, 
lcl_trace).items;

lcl_player_one_wins = Pacioli._base_matrix_is_zero(
Pacioli._base_matrix_multiply(
Pacioli._standard_matrix_delta(
Pacioli._coords(2,3,[['player_two_to_play','index_subtraction_game_GameState']])), 
Pacioli._petri_net_petri_net_petri_net_marking(
lcl_final_net)));
if (lcl_valid) {
Pacioli._standard_misc_printf(
"\nThe winner is %s", 
(lcl_player_one_wins ? "player 1" : "player 2" ))

} else {
Pacioli._standard_misc_printf(
"\nMove %d was invalid: %s", 
Pacioli._base_matrix_sum(
lcl_count, 
Pacioli._const(1)), 
Pacioli._base_list_nth(
lcl_count, 
lcl_moves))

}

})();
}

Pacioli.subtraction_game_run_examples = function () {
return (() => {
Pacioli._base_io_print(
"\nRunning example 1")
Pacioli._base_io_print(
"=================")
Pacioli.subtraction_game_run_subtraction_game(
Pacioli.subtraction_game_subtraction_game(
Pacioli._const(10)), 
Pacioli.fetchValue('subtraction_game', 'valid_game_moves'))
Pacioli._base_io_print(
"\nRunning example 2")
Pacioli._base_io_print(
"=================")
Pacioli.subtraction_game_run_subtraction_game(
Pacioli.subtraction_game_subtraction_game(
Pacioli._const(10)), 
Pacioli.fetchValue('subtraction_game', 'invalid_game_moves'))

})();
}
