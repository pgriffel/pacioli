
Pacioli.compute_index__geometry_geometry_Geom3 = function () {
return Pacioli._index('index__geometry_geometry_Geom3', 'Geom3', Pacioli.tagList([ "x","y","z" ]))
}

Pacioli._graphics_scene_scene_meshes = function (lcl_record) {
return Pacioli._base_base_apply(
function (lcl_description, lcl_arrows, lcl_meshes, lcl_paths, lcl_lights, lcl_ambient_light, lcl_labels) {  return lcl_meshes;}, 
lcl_record);
}

Pacioli._graphics_scene_with_scene_ambient_light = function (lcl_ambient_light, lcl_record) {
return Pacioli._base_base_apply(
function (lcl_description, lcl_arrows, lcl_meshes, lcl_paths, lcl_lights, lcl__, lcl_labels) {  return Pacioli._base_base_tuple(
lcl_description, 
lcl_arrows, 
lcl_meshes, 
lcl_paths, 
lcl_lights, 
lcl_ambient_light, 
lcl_labels);}, 
lcl_record);
}

Pacioli._graphics_scene_with_ambient_light = function (lcl_color, lcl_intensity, lcl_scene) {
return Pacioli._graphics_scene_with_scene_ambient_light(
Pacioli._base_base_tuple(
lcl_color, 
lcl_intensity), 
lcl_scene);
}

Pacioli._graphics_parametric_plots_graphics_parametric_plots_make_interval = function (lcl_lower, lcl_upper) {
return Pacioli._base_base_tuple(
lcl_lower, 
lcl_upper);
}

Pacioli._graphics_parametric_plots_graphics_parametric_plots_make_range2d = function (lcl_u, lcl_v) {
return Pacioli._base_base_tuple(
lcl_u, 
lcl_v);
}

Pacioli._graphics_parametric_plots_graphics_parametric_plots_make_range = function (lcl_a, lcl_b, lcl_c, lcl_d) {
return Pacioli._graphics_parametric_plots_graphics_parametric_plots_make_range2d(
Pacioli._graphics_parametric_plots_graphics_parametric_plots_make_interval(
lcl_a, 
lcl_b), 
Pacioli._graphics_parametric_plots_graphics_parametric_plots_make_interval(
lcl_c, 
lcl_d));
}

Pacioli._graphics_parametric_plots_graphics_parametric_plots_range2d_v = function (lcl_record) {
return Pacioli._base_base_apply(
function (lcl_u, lcl_v) {  return lcl_v;}, 
lcl_record);
}

Pacioli._graphics_parametric_plots_graphics_parametric_plots_interval_lower = function (lcl_record) {
return Pacioli._base_base_apply(
function (lcl_lower, lcl_upper) {  return lcl_lower;}, 
lcl_record);
}

Pacioli._graphics_parametric_plots_graphics_parametric_plots_interval_upper = function (lcl_record) {
return Pacioli._base_base_apply(
function (lcl_lower, lcl_upper) {  return lcl_upper;}, 
lcl_record);
}

Pacioli._graphics_parametric_plots_graphics_parametric_plots_interval_length = function (lcl_interval) {
return Pacioli._base_matrix_minus(
Pacioli._graphics_parametric_plots_graphics_parametric_plots_interval_upper(
lcl_interval), 
Pacioli._graphics_parametric_plots_graphics_parametric_plots_interval_lower(
lcl_interval));
}

Pacioli._graphics_parametric_plots_graphics_parametric_plots_range_height = function (lcl_range) {
return Pacioli._graphics_parametric_plots_graphics_parametric_plots_interval_length(
Pacioli._graphics_parametric_plots_graphics_parametric_plots_range2d_v(
lcl_range));
}

Pacioli._graphics_parametric_plots_graphics_parametric_plots_range2d_u = function (lcl_record) {
return Pacioli._base_base_apply(
function (lcl_u, lcl_v) {  return lcl_u;}, 
lcl_record);
}

Pacioli._graphics_parametric_plots_graphics_parametric_plots_range_width = function (lcl_range) {
return Pacioli._graphics_parametric_plots_graphics_parametric_plots_interval_length(
Pacioli._graphics_parametric_plots_graphics_parametric_plots_range2d_u(
lcl_range));
}

Pacioli._graphics_arrow_with_arrow_color = function (lcl_color, lcl_record) {
return Pacioli._base_base_apply(
function (lcl_src, lcl_dst, lcl_name, lcl_label, lcl__) {  return Pacioli._base_base_tuple(
lcl_src, 
lcl_dst, 
lcl_name, 
lcl_label, 
lcl_color);}, 
lcl_record);
}

Pacioli._graphics_color_make_color = function (lcl_color) {
return lcl_color;
}

Pacioli.compute__graphics_arrow_default_arrow_color = function () {
return Pacioli._graphics_color_make_color(
"blue");
}

Pacioli._graphics_arrow_default_arrow = function (lcl_src, lcl_dst) {
return Pacioli._base_base_tuple(
lcl_src, 
lcl_dst, 
"", 
"", 
Pacioli.fetchValue('_graphics_arrow', 'default_arrow_color'));
}

Pacioli._graphics_parametric_plots_graphics_parametric_plots_total_arrows = function (lcl_deltas, lcl_color, lcl_d) {
return (function (lcl__c_accu2) {  return Pacioli._base_list_loop_list(
lcl__c_accu2, 
function (lcl__c_accu0, lcl__c_tup1) {  return Pacioli._base_base_apply(
function (lcl_pos, lcl_du, lcl_dv) {  return (function (lcl_arrow) {  return Pacioli._base_system__add_mut(
lcl__c_accu0, 
Pacioli._graphics_arrow_with_arrow_color(
lcl_color, 
lcl_arrow));})(
Pacioli._graphics_arrow_default_arrow(
lcl_pos, 
Pacioli._base_matrix_scale(
lcl_d, 
Pacioli._base_matrix_sum(
lcl_du, 
lcl_dv))));}, 
lcl__c_tup1);}, 
lcl_deltas);})(
Pacioli._base_list_empty_list(
));
}

Pacioli.compute__base_matrix__ = function () {
return Pacioli._coords(0,1,[]);
}

Pacioli._geometry_geometry_vector3d = function (lcl_a, lcl_b, lcl_c) {
return Pacioli._base_matrix_make_matrix(
Pacioli.tagList([Pacioli._base_base_tuple(
Pacioli._coords(0,3,[['x','index__geometry_geometry_Geom3']]), 
Pacioli.fetchValue('_base_matrix', '_'), 
lcl_a), 
Pacioli._base_base_tuple(
Pacioli._coords(1,3,[['y','index__geometry_geometry_Geom3']]), 
Pacioli.fetchValue('_base_matrix', '_'), 
lcl_b), 
Pacioli._base_base_tuple(
Pacioli._coords(2,3,[['z','index__geometry_geometry_Geom3']]), 
Pacioli.fetchValue('_base_matrix', '_'), 
lcl_c)]));
}

Pacioli._graphics_parametric_plots_graphics_parametric_plots_make_parametric_plot_options = function (lcl_n, lcl_m, lcl_delta, lcl_scale_factor, lcl_show_parts, lcl_show_total, lcl_show_normals, lcl_wireframe, lcl_material, lcl_color, lcl_delta_color, lcl_normal_color) {
return Pacioli._base_base_tuple(
lcl_n, 
lcl_m, 
lcl_delta, 
lcl_scale_factor, 
lcl_show_parts, 
lcl_show_total, 
lcl_show_normals, 
lcl_wireframe, 
lcl_material, 
lcl_color, 
lcl_delta_color, 
lcl_normal_color);
}

Pacioli._graphics_parametric_plots_graphics_parametric_plots_parametric_plot_options_m = function (lcl_record) {
return Pacioli._base_base_apply(
function (lcl_n, lcl_m, lcl_delta, lcl_scale_factor, lcl_show_parts, lcl_show_total, lcl_show_normals, lcl_wireframe, lcl_material, lcl_color, lcl_delta_color, lcl_normal_color) {  return lcl_m;}, 
lcl_record);
}

Pacioli._graphics_parametric_plots_graphics_parametric_plots_parametric_plot_options_n = function (lcl_record) {
return Pacioli._base_base_apply(
function (lcl_n, lcl_m, lcl_delta, lcl_scale_factor, lcl_show_parts, lcl_show_total, lcl_show_normals, lcl_wireframe, lcl_material, lcl_color, lcl_delta_color, lcl_normal_color) {  return lcl_n;}, 
lcl_record);
}

Pacioli._graphics_parametric_plots_graphics_parametric_plots_range_vstart = function (lcl_range) {
return Pacioli._graphics_parametric_plots_graphics_parametric_plots_interval_lower(
Pacioli._graphics_parametric_plots_graphics_parametric_plots_range2d_v(
lcl_range));
}

Pacioli._standard_matrix_unit = function (lcl_A) {
return Pacioli._base_matrix_scale(
Pacioli._base_matrix_scalar_unit(
lcl_A), 
Pacioli._base_matrix_dim_div(
Pacioli._base_matrix_row_unit(
lcl_A), 
Pacioli._base_matrix_column_unit(
lcl_A)));
}

Pacioli._graphics_parametric_plots_graphics_parametric_plots_range_ustart = function (lcl_range) {
return Pacioli._graphics_parametric_plots_graphics_parametric_plots_interval_lower(
Pacioli._graphics_parametric_plots_graphics_parametric_plots_range2d_u(
lcl_range));
}

Pacioli._graphics_parametric_plots_graphics_parametric_plots_compute_deltas = function (lcl_fun, lcl_range, lcl_n, lcl_m, lcl_delta) {
return (function (lcl_u_start) {  return (function (lcl_v_start) {  return (function (lcl_u_step) {  return (function (lcl_v_step) {  return (function (lcl__c_accu5) {  return (function (lcl_indices) {  return Pacioli._base_list_loop_list(
lcl__c_accu5, 
function (lcl__c_accu4, lcl_i) {  return Pacioli._base_list_loop_list(
lcl__c_accu4, 
function (lcl__c_accu3, lcl_j) {  return ((Pacioli._base_base_equal(
Pacioli._base_matrix_mod(
lcl_i, 
lcl_m), 
Pacioli._const(0)) ? Pacioli._base_base_equal(
Pacioli._base_matrix_mod(
lcl_j, 
lcl_m), 
Pacioli._const(0)) : false ) ? (function (lcl_u) {  return (function (lcl_v) {  return (function (lcl_pos) {  return (function (lcl_vu) {  return (function (lcl_vv) {  return Pacioli._base_system__add_mut(
lcl__c_accu3, 
Pacioli._base_base_tuple(
lcl_pos, 
lcl_vu, 
lcl_vv));})(
Pacioli._base_matrix_minus(
(lcl_fun)(
lcl_u, 
Pacioli._base_matrix_sum(
lcl_v, 
Pacioli._base_matrix_multiply(
lcl_delta, 
Pacioli._standard_matrix_unit(
lcl_v)))), 
lcl_pos));})(
Pacioli._base_matrix_minus(
(lcl_fun)(
Pacioli._base_matrix_sum(
lcl_u, 
Pacioli._base_matrix_multiply(
lcl_delta, 
Pacioli._standard_matrix_unit(
lcl_u))), 
lcl_v), 
lcl_pos));})(
(lcl_fun)(
lcl_u, 
lcl_v));})(
Pacioli._base_matrix_sum(
lcl_v_start, 
Pacioli._base_matrix_multiply(
lcl_v_step, 
lcl_j)));})(
Pacioli._base_matrix_sum(
lcl_u_start, 
Pacioli._base_matrix_multiply(
lcl_u_step, 
lcl_i))) : lcl__c_accu3 );}, 
lcl_indices);}, 
lcl_indices);})(
Pacioli._base_list_naturals(
Pacioli._base_matrix_sum(
lcl_n, 
Pacioli._const(1))));})(
Pacioli._base_list_empty_list(
));})(
Pacioli._base_matrix_divide(
Pacioli._graphics_parametric_plots_graphics_parametric_plots_range_height(
lcl_range), 
lcl_n));})(
Pacioli._base_matrix_divide(
Pacioli._graphics_parametric_plots_graphics_parametric_plots_range_width(
lcl_range), 
lcl_n));})(
Pacioli._graphics_parametric_plots_graphics_parametric_plots_range_vstart(
lcl_range));})(
Pacioli._graphics_parametric_plots_graphics_parametric_plots_range_ustart(
lcl_range));
}

Pacioli._graphics_parametric_plots_graphics_parametric_plots_parametric_plot_options_show_normals = function (lcl_record) {
return Pacioli._base_base_apply(
function (lcl_n, lcl_m, lcl_delta, lcl_scale_factor, lcl_show_parts, lcl_show_total, lcl_show_normals, lcl_wireframe, lcl_material, lcl_color, lcl_delta_color, lcl_normal_color) {  return lcl_show_normals;}, 
lcl_record);
}

Pacioli._graphics_parametric_plots_graphics_parametric_plots_parametric_plot_options_delta_color = function (lcl_record) {
return Pacioli._base_base_apply(
function (lcl_n, lcl_m, lcl_delta, lcl_scale_factor, lcl_show_parts, lcl_show_total, lcl_show_normals, lcl_wireframe, lcl_material, lcl_color, lcl_delta_color, lcl_normal_color) {  return lcl_delta_color;}, 
lcl_record);
}

Pacioli._graphics_parametric_plots_graphics_parametric_plots_parametric_plot_options_show_total = function (lcl_record) {
return Pacioli._base_base_apply(
function (lcl_n, lcl_m, lcl_delta, lcl_scale_factor, lcl_show_parts, lcl_show_total, lcl_show_normals, lcl_wireframe, lcl_material, lcl_color, lcl_delta_color, lcl_normal_color) {  return lcl_show_total;}, 
lcl_record);
}

Pacioli._graphics_scene_with_scene_arrows = function (lcl_arrows, lcl_record) {
return Pacioli._base_base_apply(
function (lcl_description, lcl__, lcl_meshes, lcl_paths, lcl_lights, lcl_ambient_light, lcl_labels) {  return Pacioli._base_base_tuple(
lcl_description, 
lcl_arrows, 
lcl_meshes, 
lcl_paths, 
lcl_lights, 
lcl_ambient_light, 
lcl_labels);}, 
lcl_record);
}

Pacioli._graphics_scene_scene_arrows = function (lcl_record) {
return Pacioli._base_base_apply(
function (lcl_description, lcl_arrows, lcl_meshes, lcl_paths, lcl_lights, lcl_ambient_light, lcl_labels) {  return lcl_arrows;}, 
lcl_record);
}

Pacioli._graphics_scene_add_arrows = function (lcl_vs, lcl_scene) {
return Pacioli._graphics_scene_with_scene_arrows(
Pacioli._base_list_append(
lcl_vs, 
Pacioli._graphics_scene_scene_arrows(
lcl_scene)), 
lcl_scene);
}

Pacioli._graphics_parametric_plots_graphics_parametric_plots_parametric_plot_options_normal_color = function (lcl_record) {
return Pacioli._base_base_apply(
function (lcl_n, lcl_m, lcl_delta, lcl_scale_factor, lcl_show_parts, lcl_show_total, lcl_show_normals, lcl_wireframe, lcl_material, lcl_color, lcl_delta_color, lcl_normal_color) {  return lcl_normal_color;}, 
lcl_record);
}

Pacioli._graphics_parametric_plots_graphics_parametric_plots_partial_arrows = function (lcl_deltas, lcl_color, lcl_d) {
return (function (lcl__c_accu9) {  return Pacioli._base_list_loop_list(
lcl__c_accu9, 
function (lcl__c_accu7, lcl__c_tup8) {  return Pacioli._base_base_apply(
function (lcl_pos, lcl_du, lcl_dv) {  return Pacioli._base_list_loop_list(
lcl__c_accu7, 
function (lcl__c_accu6, lcl_arrow) {  return Pacioli._base_system__add_mut(
lcl__c_accu6, 
Pacioli._graphics_arrow_with_arrow_color(
lcl_color, 
lcl_arrow));}, 
Pacioli.tagList([Pacioli._graphics_arrow_default_arrow(
lcl_pos, 
Pacioli._base_matrix_scale(
lcl_d, 
lcl_du)), 
Pacioli._graphics_arrow_default_arrow(
lcl_pos, 
Pacioli._base_matrix_scale(
lcl_d, 
lcl_dv))]));}, 
lcl__c_tup8);}, 
lcl_deltas);})(
Pacioli._base_list_empty_list(
));
}

Pacioli._graphics_parametric_plots_graphics_parametric_plots_parametric_plot_options_scale_factor = function (lcl_record) {
return Pacioli._base_base_apply(
function (lcl_n, lcl_m, lcl_delta, lcl_scale_factor, lcl_show_parts, lcl_show_total, lcl_show_normals, lcl_wireframe, lcl_material, lcl_color, lcl_delta_color, lcl_normal_color) {  return lcl_scale_factor;}, 
lcl_record);
}

Pacioli._geometry_geometry_values3d = function (lcl_v) {
return Pacioli._base_base_tuple(
Pacioli._base_matrix_get(
lcl_v, 
Pacioli._coords(0,3,[['x','index__geometry_geometry_Geom3']]), 
Pacioli.fetchValue('_base_matrix', '_')), 
Pacioli._base_matrix_get(
lcl_v, 
Pacioli._coords(1,3,[['y','index__geometry_geometry_Geom3']]), 
Pacioli.fetchValue('_base_matrix', '_')), 
Pacioli._base_matrix_get(
lcl_v, 
Pacioli._coords(2,3,[['z','index__geometry_geometry_Geom3']]), 
Pacioli.fetchValue('_base_matrix', '_')));
}

Pacioli._geometry_geometry_cross = function (lcl_v, lcl_w) {
return Pacioli._base_base_apply(
function (lcl_vx, lcl_vy, lcl_vz) {  return Pacioli._base_base_apply(
function (lcl_wx, lcl_wy, lcl_wz) {  return Pacioli._geometry_geometry_vector3d(
Pacioli._base_matrix_minus(
Pacioli._base_matrix_multiply(
lcl_vy, 
lcl_wz), 
Pacioli._base_matrix_multiply(
lcl_vz, 
lcl_wy)), 
Pacioli._base_matrix_minus(
Pacioli._base_matrix_multiply(
lcl_vz, 
lcl_wx), 
Pacioli._base_matrix_multiply(
lcl_vx, 
lcl_wz)), 
Pacioli._base_matrix_minus(
Pacioli._base_matrix_multiply(
lcl_vx, 
lcl_wy), 
Pacioli._base_matrix_multiply(
lcl_vy, 
lcl_wx)));}, 
Pacioli._geometry_geometry_values3d(
lcl_w));}, 
Pacioli._geometry_geometry_values3d(
lcl_v));
}

Pacioli._standard_matrix_inner = function (lcl_x, lcl_y) {
return Pacioli._base_matrix_get(
Pacioli._base_matrix_mmult(
Pacioli._base_matrix_transpose(
lcl_x), 
lcl_y), 
Pacioli.fetchValue('_base_matrix', '_'), 
Pacioli.fetchValue('_base_matrix', '_'));
}

Pacioli._standard_matrix_norm = function (lcl_x) {
return Pacioli._base_matrix_sqrt(
Pacioli._standard_matrix_inner(
lcl_x, 
lcl_x));
}

Pacioli._geometry_geometry_perpendicular = function (lcl_v, lcl_w) {
return Pacioli._base_matrix_scale(
Pacioli._base_matrix_divide(
Pacioli._const(1), 
Pacioli._base_matrix_sqrt(
Pacioli._base_matrix_multiply(
Pacioli._standard_matrix_norm(
lcl_v), 
Pacioli._standard_matrix_norm(
lcl_w)))), 
Pacioli._geometry_geometry_cross(
lcl_v, 
lcl_w));
}

Pacioli._graphics_parametric_plots_graphics_parametric_plots_normal_arrows = function (lcl_deltas, lcl_color, lcl_d) {
return (function (lcl__c_accu12) {  return Pacioli._base_list_loop_list(
lcl__c_accu12, 
function (lcl__c_accu10, lcl__c_tup11) {  return Pacioli._base_base_apply(
function (lcl_pos, lcl_du, lcl_dv) {  return (function (lcl_arrow) {  return Pacioli._base_system__add_mut(
lcl__c_accu10, 
Pacioli._graphics_arrow_with_arrow_color(
lcl_color, 
lcl_arrow));})(
Pacioli._graphics_arrow_default_arrow(
lcl_pos, 
Pacioli._base_matrix_scale(
lcl_d, 
Pacioli._geometry_geometry_perpendicular(
lcl_du, 
lcl_dv))));}, 
lcl__c_tup11);}, 
lcl_deltas);})(
Pacioli._base_list_empty_list(
));
}

Pacioli._graphics_parametric_plots_graphics_parametric_plots_parametric_plot_options_show_parts = function (lcl_record) {
return Pacioli._base_base_apply(
function (lcl_n, lcl_m, lcl_delta, lcl_scale_factor, lcl_show_parts, lcl_show_total, lcl_show_normals, lcl_wireframe, lcl_material, lcl_color, lcl_delta_color, lcl_normal_color) {  return lcl_show_parts;}, 
lcl_record);
}

Pacioli._graphics_parametric_plots_graphics_parametric_plots_plot_delta_arrows = function (lcl_deltas, lcl_options, lcl_scene) {
return (function (lcl_d) {  return (() => {
let lcl_new_scene;
lcl_new_scene = lcl_scene;
if (Pacioli._graphics_parametric_plots_graphics_parametric_plots_parametric_plot_options_show_normals(
lcl_options)) {
lcl_new_scene = Pacioli._graphics_scene_add_arrows(
Pacioli._graphics_parametric_plots_graphics_parametric_plots_normal_arrows(
lcl_deltas, 
Pacioli._graphics_parametric_plots_graphics_parametric_plots_parametric_plot_options_normal_color(
lcl_options), 
lcl_d), 
lcl_new_scene);

}
if (Pacioli._graphics_parametric_plots_graphics_parametric_plots_parametric_plot_options_show_parts(
lcl_options)) {
lcl_new_scene = Pacioli._graphics_scene_add_arrows(
Pacioli._graphics_parametric_plots_graphics_parametric_plots_partial_arrows(
lcl_deltas, 
Pacioli._graphics_parametric_plots_graphics_parametric_plots_parametric_plot_options_delta_color(
lcl_options), 
lcl_d), 
lcl_new_scene);

}
if (Pacioli._graphics_parametric_plots_graphics_parametric_plots_parametric_plot_options_show_total(
lcl_options)) {
lcl_new_scene = Pacioli._graphics_scene_add_arrows(
Pacioli._graphics_parametric_plots_graphics_parametric_plots_total_arrows(
lcl_deltas, 
Pacioli._graphics_parametric_plots_graphics_parametric_plots_parametric_plot_options_delta_color(
lcl_options), 
lcl_d), 
lcl_new_scene);

}
return lcl_new_scene;


})();})(
Pacioli._graphics_parametric_plots_graphics_parametric_plots_parametric_plot_options_scale_factor(
lcl_options));
}

Pacioli._graphics_parametric_plots_graphics_parametric_plots_parametric_plot_options_delta = function (lcl_record) {
return Pacioli._base_base_apply(
function (lcl_n, lcl_m, lcl_delta, lcl_scale_factor, lcl_show_parts, lcl_show_total, lcl_show_normals, lcl_wireframe, lcl_material, lcl_color, lcl_delta_color, lcl_normal_color) {  return lcl_delta;}, 
lcl_record);
}

Pacioli._graphics_parametric_plots_graphics_parametric_plots_plot_parametric_surface_deltas = function (lcl_fun, lcl_range, lcl_options, lcl_scene) {
return (function (lcl_n) {  return (function (lcl_m) {  return (function (lcl_d) {  return (function (lcl_delta) {  return (function (lcl_deltas) {  return (() => {
let lcl_new_scene;
lcl_new_scene = lcl_scene;
lcl_new_scene = Pacioli._graphics_parametric_plots_graphics_parametric_plots_plot_delta_arrows(
lcl_deltas, 
lcl_options, 
lcl_new_scene);
return lcl_new_scene;


})();})(
Pacioli._graphics_parametric_plots_graphics_parametric_plots_compute_deltas(
lcl_fun, 
lcl_range, 
lcl_n, 
lcl_m, 
lcl_delta));})(
Pacioli._graphics_parametric_plots_graphics_parametric_plots_parametric_plot_options_delta(
lcl_options));})(
Pacioli._graphics_parametric_plots_graphics_parametric_plots_parametric_plot_options_scale_factor(
lcl_options));})(
Pacioli._graphics_parametric_plots_graphics_parametric_plots_parametric_plot_options_m(
lcl_options));})(
Pacioli._graphics_parametric_plots_graphics_parametric_plots_parametric_plot_options_n(
lcl_options));
}
Pacioli.compute_sbase_candela = function () {
return {symbol: "cd"}
}

Pacioli._graphics_scene_scene_lights = function (lcl_record) {
return Pacioli._base_base_apply(
function (lcl_description, lcl_arrows, lcl_meshes, lcl_paths, lcl_lights, lcl_ambient_light, lcl_labels) {  return lcl_lights;}, 
lcl_record);
}

Pacioli._graphics_scene_with_scene_lights = function (lcl_lights, lcl_record) {
return Pacioli._base_base_apply(
function (lcl_description, lcl_arrows, lcl_meshes, lcl_paths, lcl__, lcl_ambient_light, lcl_labels) {  return Pacioli._base_base_tuple(
lcl_description, 
lcl_arrows, 
lcl_meshes, 
lcl_paths, 
lcl_lights, 
lcl_ambient_light, 
lcl_labels);}, 
lcl_record);
}

Pacioli._graphics_scene_add_spotlights = function (lcl_ls, lcl_scene) {
return Pacioli._graphics_scene_with_scene_lights(
Pacioli._base_list_append(
lcl_ls, 
Pacioli._graphics_scene_scene_lights(
lcl_scene)), 
lcl_scene);
}

Pacioli._graphics_scene_scene_paths = function (lcl_record) {
return Pacioli._base_base_apply(
function (lcl_description, lcl_arrows, lcl_meshes, lcl_paths, lcl_lights, lcl_ambient_light, lcl_labels) {  return lcl_paths;}, 
lcl_record);
}

Pacioli._graphics_scene_with_scene_paths = function (lcl_paths, lcl_record) {
return Pacioli._base_base_apply(
function (lcl_description, lcl_arrows, lcl_meshes, lcl__, lcl_lights, lcl_ambient_light, lcl_labels) {  return Pacioli._base_base_tuple(
lcl_description, 
lcl_arrows, 
lcl_meshes, 
lcl_paths, 
lcl_lights, 
lcl_ambient_light, 
lcl_labels);}, 
lcl_record);
}

Pacioli._graphics_scene_add_paths = function (lcl_ps, lcl_scene) {
return Pacioli._graphics_scene_with_scene_paths(
Pacioli._base_list_append(
lcl_ps, 
Pacioli._graphics_scene_scene_paths(
lcl_scene)), 
lcl_scene);
}

Pacioli._graphics_parametric_plots_graphics_parametric_plots_parametric_plot_options_color = function (lcl_record) {
return Pacioli._base_base_apply(
function (lcl_n, lcl_m, lcl_delta, lcl_scale_factor, lcl_show_parts, lcl_show_total, lcl_show_normals, lcl_wireframe, lcl_material, lcl_color, lcl_delta_color, lcl_normal_color) {  return lcl_color;}, 
lcl_record);
}

Pacioli._graphics_path_make_path = function (lcl_points, lcl_color) {
return Pacioli._base_base_tuple(
lcl_points, 
lcl_color);
}

Pacioli._graphics_parametric_plots_graphics_parametric_plots_path = function (lcl_fun, lcl_u0, lcl_v0, lcl_du, lcl_dv, lcl_n) {
return (function (lcl__c_accu14) {  return Pacioli._base_list_loop_list(
lcl__c_accu14, 
function (lcl__c_accu13, lcl_i) {  return (function (lcl_u) {  return (function (lcl_v) {  return Pacioli._base_system__add_mut(
lcl__c_accu13, 
(lcl_fun)(
lcl_u, 
lcl_v));})(
Pacioli._base_matrix_sum(
lcl_v0, 
Pacioli._base_matrix_multiply(
lcl_dv, 
lcl_i)));})(
Pacioli._base_matrix_sum(
lcl_u0, 
Pacioli._base_matrix_multiply(
lcl_du, 
lcl_i)));}, 
Pacioli._base_list_naturals(
Pacioli._base_matrix_sum(
lcl_n, 
Pacioli._const(1))));})(
Pacioli._base_list_empty_list(
));
}

Pacioli._graphics_parametric_plots_graphics_parametric_plots_surface_lines = function (lcl_fun, lcl_range, lcl_n) {
return (function (lcl_u) {  return (function (lcl_v) {  return (function (lcl_du) {  return (function (lcl_dv) {  return (function (lcl_indices) {  return Pacioli._base_list_append(
(function (lcl__c_accu16) {  return Pacioli._base_list_loop_list(
lcl__c_accu16, 
function (lcl__c_accu15, lcl_i) {  return (function (lcl_uu) {  return Pacioli._base_system__add_mut(
lcl__c_accu15, 
Pacioli._graphics_parametric_plots_graphics_parametric_plots_path(
lcl_fun, 
lcl_uu, 
lcl_v, 
Pacioli._base_matrix_multiply(
Pacioli._const(0), 
lcl_du), 
lcl_dv, 
lcl_n));})(
Pacioli._base_matrix_sum(
lcl_u, 
Pacioli._base_matrix_multiply(
lcl_du, 
lcl_i)));}, 
lcl_indices);})(
Pacioli._base_list_empty_list(
)), 
(function (lcl__c_accu18) {  return Pacioli._base_list_loop_list(
lcl__c_accu18, 
function (lcl__c_accu17, lcl_i) {  return (function (lcl_vv) {  return Pacioli._base_system__add_mut(
lcl__c_accu17, 
Pacioli._graphics_parametric_plots_graphics_parametric_plots_path(
lcl_fun, 
lcl_u, 
lcl_vv, 
lcl_du, 
Pacioli._base_matrix_multiply(
Pacioli._const(0), 
lcl_dv), 
lcl_n));})(
Pacioli._base_matrix_sum(
lcl_v, 
Pacioli._base_matrix_multiply(
lcl_dv, 
lcl_i)));}, 
lcl_indices);})(
Pacioli._base_list_empty_list(
)));})(
Pacioli._base_list_naturals(
Pacioli._base_matrix_sum(
lcl_n, 
Pacioli._const(1))));})(
Pacioli._base_matrix_divide(
Pacioli._graphics_parametric_plots_graphics_parametric_plots_range_height(
lcl_range), 
lcl_n));})(
Pacioli._base_matrix_divide(
Pacioli._graphics_parametric_plots_graphics_parametric_plots_range_width(
lcl_range), 
lcl_n));})(
Pacioli._graphics_parametric_plots_graphics_parametric_plots_range_vstart(
lcl_range));})(
Pacioli._graphics_parametric_plots_graphics_parametric_plots_range_ustart(
lcl_range));
}

Pacioli._graphics_parametric_plots_graphics_parametric_plots_compute_surface_lines = function (lcl_fun, lcl_range, lcl_options) {
return (function (lcl_n) {  return (function (lcl_color) {  return (function (lcl__c_accu20) {  return Pacioli._base_list_loop_list(
lcl__c_accu20, 
function (lcl__c_accu19, lcl_lines) {  return Pacioli._base_system__add_mut(
lcl__c_accu19, 
Pacioli._graphics_path_make_path(
lcl_lines, 
lcl_color));}, 
Pacioli._graphics_parametric_plots_graphics_parametric_plots_surface_lines(
lcl_fun, 
lcl_range, 
lcl_n));})(
Pacioli._base_list_empty_list(
));})(
Pacioli._graphics_parametric_plots_graphics_parametric_plots_parametric_plot_options_color(
lcl_options));})(
Pacioli._graphics_parametric_plots_graphics_parametric_plots_parametric_plot_options_n(
lcl_options));
}

Pacioli._graphics_parametric_plots_graphics_parametric_plots_plot_parametric_surface_grid = function (lcl_fun, lcl_range, lcl_options, lcl_scene) {
return Pacioli._graphics_scene_add_paths(
Pacioli._graphics_parametric_plots_graphics_parametric_plots_compute_surface_lines(
lcl_fun, 
lcl_range, 
lcl_options), 
lcl_scene);
}

Pacioli._graphics_light_make_spotlight = function (lcl_position, lcl_targte, lcl_color, lcl_intensity) {
return Pacioli._base_base_tuple(
lcl_position, 
lcl_targte, 
lcl_color, 
lcl_intensity);
}

Pacioli._graphics_scene_with_scene_meshes = function (lcl_meshes, lcl_record) {
return Pacioli._base_base_apply(
function (lcl_description, lcl_arrows, lcl__, lcl_paths, lcl_lights, lcl_ambient_light, lcl_labels) {  return Pacioli._base_base_tuple(
lcl_description, 
lcl_arrows, 
lcl_meshes, 
lcl_paths, 
lcl_lights, 
lcl_ambient_light, 
lcl_labels);}, 
lcl_record);
}

Pacioli._graphics_scene_add_meshes = function (lcl_ms, lcl_scene) {
return Pacioli._graphics_scene_with_scene_meshes(
Pacioli._base_list_append(
lcl_ms, 
Pacioli._graphics_scene_scene_meshes(
lcl_scene)), 
lcl_scene);
}

Pacioli._graphics_parametric_plots_graphics_parametric_plots_parametric_plot_options_material = function (lcl_record) {
return Pacioli._base_base_apply(
function (lcl_n, lcl_m, lcl_delta, lcl_scale_factor, lcl_show_parts, lcl_show_total, lcl_show_normals, lcl_wireframe, lcl_material, lcl_color, lcl_delta_color, lcl_normal_color) {  return lcl_material;}, 
lcl_record);
}

Pacioli._graphics_mesh_with_mesh_wireframe = function (lcl_wireframe, lcl_record) {
return Pacioli._base_base_apply(
function (lcl_vertices, lcl_faces, lcl_position, lcl_rotation, lcl_name, lcl__, lcl_material) {  return Pacioli._base_base_tuple(
lcl_vertices, 
lcl_faces, 
lcl_position, 
lcl_rotation, 
lcl_name, 
lcl_wireframe, 
lcl_material);}, 
lcl_record);
}

Pacioli._graphics_mesh_set_wireframe = function (lcl_mesh, lcl_status) {
return Pacioli._graphics_mesh_with_mesh_wireframe(
lcl_status, 
lcl_mesh);
}

Pacioli._graphics_mesh_with_mesh_material = function (lcl_material, lcl_record) {
return Pacioli._base_base_apply(
function (lcl_vertices, lcl_faces, lcl_position, lcl_rotation, lcl_name, lcl_wireframe, lcl__) {  return Pacioli._base_base_tuple(
lcl_vertices, 
lcl_faces, 
lcl_position, 
lcl_rotation, 
lcl_name, 
lcl_wireframe, 
lcl_material);}, 
lcl_record);
}

Pacioli._graphics_parametric_plots_graphics_parametric_plots_parametric_plot_options_wireframe = function (lcl_record) {
return Pacioli._base_base_apply(
function (lcl_n, lcl_m, lcl_delta, lcl_scale_factor, lcl_show_parts, lcl_show_total, lcl_show_normals, lcl_wireframe, lcl_material, lcl_color, lcl_delta_color, lcl_normal_color) {  return lcl_wireframe;}, 
lcl_record);
}
Pacioli.compute_sbase_radian = function () {
return {definition: Pacioli._dimnum(1, []), symbol: "rad"}

}

Pacioli._graphics_mesh_default_mesh = function (lcl_vertices, lcl_faces) {
return Pacioli._base_base_tuple(
lcl_vertices, 
lcl_faces, 
Pacioli._base_base_nothing(
), 
Pacioli._base_base_tuple(
Pacioli._base_matrix_multiply(
Pacioli._const(0), 
Pacioli._unitmat([['radian',1]], [], [], [], [])), 
Pacioli._base_matrix_multiply(
Pacioli._const(0), 
Pacioli._unitmat([['radian',1]], [], [], [], [])), 
Pacioli._base_matrix_multiply(
Pacioli._const(0), 
Pacioli._unitmat([['radian',1]], [], [], [], []))), 
"", 
false, 
"none");
}

Pacioli._graphics_mesh_face = function (lcl_i, lcl_j, lcl_k) {
return Pacioli._base_base_tuple(
lcl_i, 
lcl_j, 
lcl_k);
}

Pacioli._graphics_mesh_vertex = function (lcl_vec, lcl_color) {
return Pacioli._base_base_tuple(
lcl_vec, 
lcl_color);
}

Pacioli._graphics_parametric_plots_graphics_parametric_plots_compute_surface_mesh = function (lcl_fun, lcl_range, lcl_options) {
return (function (lcl_n) {  return (function (lcl_color) {  return (function (lcl_u0) {  return (function (lcl_v0) {  return (function (lcl_du) {  return (function (lcl_dv) {  return (function (lcl_indices) {  return (function (lcl_vertices) {  return (function (lcl_faces) {  return Pacioli._graphics_mesh_default_mesh(
lcl_vertices, 
lcl_faces);})(
(function (lcl__c_accu27) {  return Pacioli._base_list_loop_list(
lcl__c_accu27, 
function (lcl__c_accu26, lcl_i) {  return Pacioli._base_list_loop_list(
lcl__c_accu26, 
function (lcl__c_accu25, lcl_j) {  return (function (lcl_k) {  return Pacioli._base_list_loop_list(
lcl__c_accu25, 
function (lcl__c_accu24, lcl_f) {  return Pacioli._base_system__add_mut(
lcl__c_accu24, 
lcl_f);}, 
Pacioli.tagList([Pacioli._graphics_mesh_face(
Pacioli._base_matrix_sum(
lcl_k, 
lcl_i), 
Pacioli._base_matrix_sum(
Pacioli._base_matrix_sum(
lcl_k, 
lcl_i), 
Pacioli._const(1)), 
Pacioli._base_matrix_sum(
Pacioli._base_matrix_sum(
Pacioli._base_matrix_sum(
lcl_k, 
lcl_n), 
Pacioli._const(1)), 
lcl_i)), 
Pacioli._graphics_mesh_face(
Pacioli._base_matrix_sum(
Pacioli._base_matrix_sum(
lcl_k, 
lcl_i), 
Pacioli._const(1)), 
Pacioli._base_matrix_sum(
Pacioli._base_matrix_sum(
Pacioli._base_matrix_sum(
lcl_k, 
lcl_n), 
Pacioli._const(1)), 
lcl_i), 
Pacioli._base_matrix_sum(
Pacioli._base_matrix_sum(
Pacioli._base_matrix_sum(
lcl_k, 
lcl_n), 
Pacioli._const(2)), 
lcl_i))]));})(
Pacioli._base_matrix_multiply(
lcl_j, 
Pacioli._base_matrix_sum(
lcl_n, 
Pacioli._const(1))));}, 
Pacioli._base_list_naturals(
lcl_n));}, 
Pacioli._base_list_naturals(
lcl_n));})(
Pacioli._base_list_empty_list(
)));})(
(function (lcl__c_accu23) {  return Pacioli._base_list_loop_list(
lcl__c_accu23, 
function (lcl__c_accu22, lcl_i) {  return Pacioli._base_list_loop_list(
lcl__c_accu22, 
function (lcl__c_accu21, lcl_j) {  return (function (lcl_u) {  return (function (lcl_v) {  return Pacioli._base_system__add_mut(
lcl__c_accu21, 
Pacioli._graphics_mesh_vertex(
(lcl_fun)(
lcl_u, 
lcl_v), 
lcl_color));})(
Pacioli._base_matrix_sum(
lcl_v0, 
Pacioli._base_matrix_multiply(
lcl_j, 
lcl_dv)));})(
Pacioli._base_matrix_sum(
lcl_u0, 
Pacioli._base_matrix_multiply(
lcl_i, 
lcl_du)));}, 
lcl_indices);}, 
lcl_indices);})(
Pacioli._base_list_empty_list(
)));})(
Pacioli._base_list_naturals(
Pacioli._base_matrix_sum(
lcl_n, 
Pacioli._const(1))));})(
Pacioli._base_matrix_divide(
Pacioli._graphics_parametric_plots_graphics_parametric_plots_range_height(
lcl_range), 
lcl_n));})(
Pacioli._base_matrix_divide(
Pacioli._graphics_parametric_plots_graphics_parametric_plots_range_width(
lcl_range), 
lcl_n));})(
Pacioli._graphics_parametric_plots_graphics_parametric_plots_range_vstart(
lcl_range));})(
Pacioli._graphics_parametric_plots_graphics_parametric_plots_range_ustart(
lcl_range));})(
Pacioli._graphics_parametric_plots_graphics_parametric_plots_parametric_plot_options_color(
lcl_options));})(
Pacioli._graphics_parametric_plots_graphics_parametric_plots_parametric_plot_options_n(
lcl_options));
}

Pacioli._graphics_parametric_plots_graphics_parametric_plots_plot_parametric_surface = function (lcl_fun, lcl_range, lcl_options, lcl_scene) {
return (() => {
let lcl_mesh;
lcl_mesh = Pacioli._graphics_parametric_plots_graphics_parametric_plots_compute_surface_mesh(
lcl_fun, 
lcl_range, 
lcl_options);
lcl_mesh = Pacioli._graphics_mesh_set_wireframe(
lcl_mesh, 
Pacioli._graphics_parametric_plots_graphics_parametric_plots_parametric_plot_options_wireframe(
lcl_options));
lcl_mesh = Pacioli._graphics_mesh_with_mesh_material(
Pacioli._graphics_parametric_plots_graphics_parametric_plots_parametric_plot_options_material(
lcl_options), 
lcl_mesh);
return Pacioli._graphics_scene_add_meshes(
Pacioli.tagList([lcl_mesh]), 
lcl_scene);


})();
}

Pacioli._graphics_scene_empty_scene = function (lcl_description) {
return Pacioli._base_base_tuple(
lcl_description, 
Pacioli._base_list_empty_list(
), 
Pacioli._base_list_empty_list(
), 
Pacioli._base_list_empty_list(
), 
Pacioli._base_list_empty_list(
), 
Pacioli._base_base_tuple(
"white", 
Pacioli._const(1)), 
Pacioli._base_list_empty_list(
));
}
Pacioli.compute_sbase_metre = function () {
return {symbol: "m"}
}

Pacioli.compute__standard_misc_pi = function () {
return Pacioli._const(3.141592653589793);
}

Pacioli._standard_matrix_atan = function (lcl_x) {
return Pacioli._base_matrix_multiply(
Pacioli._base_system__atan(
lcl_x), 
Pacioli._unitmat([['radian',1]], [], [], [], []));
}

Pacioli._graphics_parametric_plots_graphics_parametric_plots_path_deltas = function (lcl_fun, lcl_u0, lcl_v0, lcl_du, lcl_dv, lcl_n, lcl_m, lcl_d) {
return (function (lcl__c_accu29) {  return Pacioli._base_list_loop_list(
lcl__c_accu29, 
function (lcl__c_accu28, lcl_i) {  return (Pacioli._base_base_equal(
Pacioli._base_matrix_mod(
lcl_i, 
lcl_m), 
Pacioli._const(0)) ? (function (lcl_u) {  return (function (lcl_v) {  return (function (lcl_pos) {  return (function (lcl_vv) {  return (function (lcl_vu) {  return Pacioli._base_system__add_mut(
lcl__c_accu28, 
Pacioli._base_base_tuple(
lcl_pos, 
lcl_vv, 
lcl_vu));})(
Pacioli._base_matrix_minus(
(lcl_fun)(
lcl_u, 
Pacioli._base_matrix_sum(
lcl_v, 
Pacioli._base_matrix_multiply(
lcl_d, 
Pacioli._standard_matrix_unit(
lcl_v)))), 
lcl_pos));})(
Pacioli._base_matrix_minus(
(lcl_fun)(
Pacioli._base_matrix_sum(
lcl_u, 
Pacioli._base_matrix_multiply(
lcl_d, 
Pacioli._standard_matrix_unit(
lcl_u))), 
lcl_v), 
lcl_pos));})(
(lcl_fun)(
lcl_u, 
lcl_v));})(
Pacioli._base_matrix_sum(
lcl_v0, 
Pacioli._base_matrix_multiply(
lcl_dv, 
lcl_i)));})(
Pacioli._base_matrix_sum(
lcl_u0, 
Pacioli._base_matrix_multiply(
lcl_du, 
lcl_i))) : lcl__c_accu28 );}, 
Pacioli._base_list_naturals(
Pacioli._base_matrix_sum(
lcl_n, 
Pacioli._const(1))));})(
Pacioli._base_list_empty_list(
));
}

Pacioli._graphics_parametric_plots_graphics_parametric_plots_path_arrows = function (lcl_positions, lcl_color) {
return (function (lcl__c_accu32) {  return Pacioli._base_list_loop_list(
lcl__c_accu32, 
function (lcl__c_accu30, lcl__c_tup31) {  return Pacioli._base_base_apply(
function (lcl_pos, lcl_du) {  return Pacioli._base_system__add_mut(
lcl__c_accu30, 
Pacioli._graphics_arrow_with_arrow_color(
lcl_color, 
Pacioli._graphics_arrow_default_arrow(
lcl_pos, 
Pacioli._base_matrix_minus(
lcl_du, 
lcl_pos))));}, 
lcl__c_tup31);}, 
Pacioli._base_list_zip(
lcl_positions, 
Pacioli._base_list_tail(
lcl_positions)));})(
Pacioli._base_list_empty_list(
));
}

Pacioli._graphics_parametric_plots_graphics_parametric_plots_plot_parametric_path = function (lcl_fun, lcl_u0, lcl_v0, lcl_du, lcl_dv, lcl_options, lcl_scene) {
return (function (lcl_n) {  return (function (lcl_m) {  return (function (lcl_delta) {  return (function (lcl_color) {  return (function (lcl_deltas) {  return (() => {
let lcl_new_scene;
lcl_new_scene = Pacioli._graphics_scene_add_arrows(
Pacioli._graphics_parametric_plots_graphics_parametric_plots_path_arrows(
(function (lcl__c_accu35) {  return Pacioli._base_list_loop_list(
lcl__c_accu35, 
function (lcl__c_accu33, lcl__c_tup34) {  return Pacioli._base_base_apply(
function (lcl_pos, lcl__2, lcl__3) {  return Pacioli._base_system__add_mut(
lcl__c_accu33, 
lcl_pos);}, 
lcl__c_tup34);}, 
lcl_deltas);})(
Pacioli._base_list_empty_list(
)), 
lcl_color), 
lcl_scene);
lcl_new_scene = (function (lcl_deltas2) {  return Pacioli._graphics_parametric_plots_graphics_parametric_plots_plot_delta_arrows(
lcl_deltas2, 
lcl_options, 
lcl_new_scene);})(
(Pacioli._base_base_equal(
lcl_m, 
Pacioli._const(1)) ? lcl_deltas : Pacioli._graphics_parametric_plots_graphics_parametric_plots_path_deltas(
lcl_fun, 
lcl_u0, 
lcl_v0, 
lcl_du, 
lcl_dv, 
lcl_n, 
lcl_m, 
lcl_delta) ));
return lcl_new_scene;


})();})(
Pacioli._graphics_parametric_plots_graphics_parametric_plots_path_deltas(
lcl_fun, 
lcl_u0, 
lcl_v0, 
lcl_du, 
lcl_dv, 
lcl_n, 
Pacioli._const(1), 
lcl_delta));})(
Pacioli._graphics_parametric_plots_graphics_parametric_plots_parametric_plot_options_color(
lcl_options));})(
Pacioli._graphics_parametric_plots_graphics_parametric_plots_parametric_plot_options_delta(
lcl_options));})(
Pacioli._graphics_parametric_plots_graphics_parametric_plots_parametric_plot_options_m(
lcl_options));})(
Pacioli._graphics_parametric_plots_graphics_parametric_plots_parametric_plot_options_n(
lcl_options));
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

Pacioli.compute_index__geometry_geometry_Geom2 = function () {
return Pacioli._index('index__geometry_geometry_Geom2', 'Geom2', Pacioli.tagList([ "x","y" ]))
}
Pacioli.compute_sbase_percent = function () {
return {definition: Pacioli._dimnum(0.01, []), symbol: "%"}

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

Pacioli.compute_surfaces_DELTA_COLOR = function () {
return Pacioli._graphics_color_make_color(
"red");
}

Pacioli.surfaces_make_center_spot_light = function (lcl_position, lcl_intensity) {
return Pacioli._graphics_light_make_spotlight(
lcl_position, 
Pacioli._base_matrix_scale(
Pacioli._const(0), 
lcl_position), 
Pacioli._graphics_color_make_color(
"white"), 
lcl_intensity);
}

Pacioli.compute_surfaces_MATERIAL = function () {
return "Normal";
}

Pacioli.compute_surfaces_LINE_COLOR = function () {
return Pacioli._graphics_color_make_color(
"steelblue");
}

Pacioli.compute_surfaces_NORMAL_COLOR = function () {
return Pacioli._graphics_color_make_color(
"green");
}

Pacioli.surfaces_build_example_scene = function (lcl_fun, lcl_range, lcl_options) {
return Pacioli._base_base_apply(
function (lcl_n, lcl_m, lcl_d, lcl_grid, lcl_surface, lcl_wireframe, lcl_parts, lcl_total, lcl_normals) {  return (function (lcl_plot_options) {  return (function (lcl_light_sources) {  return (function (lcl_uom) {  return (function (lcl_lights) {  return (() => {
let lcl_scene;
lcl_scene = Pacioli._graphics_scene_empty_scene(
"surface parametrization");
lcl_scene = Pacioli._graphics_scene_with_ambient_light(
"white", 
Pacioli._const(0.3), 
lcl_scene);
lcl_scene = Pacioli._graphics_scene_add_spotlights(
lcl_lights, 
lcl_scene);
if (lcl_surface) {
lcl_scene = Pacioli._graphics_parametric_plots_graphics_parametric_plots_plot_parametric_surface(
lcl_fun, 
lcl_range, 
lcl_plot_options, 
lcl_scene);

}
if (lcl_grid) {
lcl_scene = Pacioli._graphics_parametric_plots_graphics_parametric_plots_plot_parametric_surface_grid(
lcl_fun, 
lcl_range, 
lcl_plot_options, 
lcl_scene);

}
if (((lcl_parts ? true : lcl_total ) ? true : lcl_normals )) {
lcl_scene = Pacioli._graphics_parametric_plots_graphics_parametric_plots_plot_parametric_surface_deltas(
lcl_fun, 
lcl_range, 
lcl_plot_options, 
lcl_scene);

}
return lcl_scene;


})();})(
(function (lcl__c_accu37) {  return Pacioli._base_list_loop_list(
lcl__c_accu37, 
function (lcl__c_accu36, lcl_vec) {  return Pacioli._base_system__add_mut(
lcl__c_accu36, 
Pacioli.surfaces_make_center_spot_light(
Pacioli._base_matrix_multiply(
lcl_vec, 
lcl_uom), 
Pacioli._base_matrix_multiply(
Pacioli._const(1000), 
Pacioli._unitmat([['candela',1]], [], [], [], []))));}, 
lcl_light_sources);})(
Pacioli._base_list_empty_list(
)));})(
Pacioli._standard_matrix_unit(
(lcl_fun)(
Pacioli._graphics_parametric_plots_graphics_parametric_plots_range_ustart(
lcl_range), 
Pacioli._graphics_parametric_plots_graphics_parametric_plots_range_vstart(
lcl_range))));})(
Pacioli.tagList([Pacioli._geometry_geometry_vector3d(
Pacioli._const(50), 
Pacioli._const(50), 
Pacioli._const(50)), 
Pacioli._geometry_geometry_vector3d(
Pacioli._const(50), 
Pacioli._base_matrix_negative(
Pacioli._const(50)), 
Pacioli._const(50)), 
Pacioli._geometry_geometry_vector3d(
Pacioli._base_matrix_negative(
Pacioli._const(50)), 
Pacioli._const(50), 
Pacioli._const(50)), 
Pacioli._geometry_geometry_vector3d(
Pacioli._base_matrix_negative(
Pacioli._const(50)), 
Pacioli._base_matrix_negative(
Pacioli._const(50)), 
Pacioli._const(50))]));})(
Pacioli._graphics_parametric_plots_graphics_parametric_plots_make_parametric_plot_options(
lcl_n, 
lcl_m, 
Pacioli._const(0.01), 
lcl_d, 
lcl_parts, 
lcl_total, 
lcl_normals, 
lcl_wireframe, 
Pacioli.fetchValue('surfaces', 'MATERIAL'), 
Pacioli.fetchValue('surfaces', 'LINE_COLOR'), 
Pacioli.fetchValue('surfaces', 'DELTA_COLOR'), 
Pacioli.fetchValue('surfaces', 'NORMAL_COLOR')));}, 
lcl_options);
}

Pacioli.surfaces_circular_wave_scene = function (lcl_a, lcl_c, lcl_n, lcl_m, lcl_d, lcl_grid, lcl_surface, lcl_wireframe, lcl_parts, lcl_total, lcl_normals) {
return (function (lcl_f) {  return (function (lcl_range) {  return (function (lcl_options) {  return Pacioli.surfaces_build_example_scene(
lcl_f, 
lcl_range, 
lcl_options);})(
Pacioli._base_base_tuple(
lcl_n, 
lcl_m, 
lcl_d, 
lcl_grid, 
lcl_surface, 
lcl_wireframe, 
lcl_parts, 
lcl_total, 
lcl_normals));})(
Pacioli._graphics_parametric_plots_graphics_parametric_plots_make_range(
Pacioli._base_matrix_negative(
Pacioli._base_matrix_multiply(
Pacioli._const(8), 
Pacioli._unitmat([['metre',1]], [], [], [], []))), 
Pacioli._base_matrix_multiply(
Pacioli._const(8), 
Pacioli._unitmat([['metre',1]], [], [], [], [])), 
Pacioli._base_matrix_negative(
Pacioli._base_matrix_multiply(
Pacioli._const(8), 
Pacioli._unitmat([['metre',1]], [], [], [], []))), 
Pacioli._base_matrix_multiply(
Pacioli._const(8), 
Pacioli._unitmat([['metre',1]], [], [], [], []))));})(
function (lcl_u, lcl_v) {  return (function (lcl_r) {  return Pacioli._geometry_geometry_vector3d(
lcl_u, 
lcl_v, 
Pacioli._base_matrix_multiply(
lcl_a, 
Pacioli._base_matrix_cos(
Pacioli._base_matrix_multiply(
lcl_r, 
lcl_c))));})(
Pacioli._base_matrix_sqrt(
Pacioli._base_matrix_sum(
(function (lcl_multiply2) {  return Pacioli._base_matrix_multiply(
lcl_multiply2, 
lcl_multiply2);})(
lcl_u), 
(function (lcl_multiply3) {  return Pacioli._base_matrix_multiply(
lcl_multiply3, 
lcl_multiply3);})(
lcl_v))));});
}

Pacioli.surfaces_flower_scene = function (lcl_a, lcl_b, lcl_c, lcl_k, lcl_n, lcl_m, lcl_d, lcl_grid, lcl_surface, lcl_wireframe, lcl_parts, lcl_total, lcl_normals) {
return (function (lcl_f) {  return (function (lcl_range) {  return (function (lcl_options) {  return Pacioli.surfaces_build_example_scene(
lcl_f, 
lcl_range, 
lcl_options);})(
Pacioli._base_base_tuple(
lcl_n, 
lcl_m, 
lcl_d, 
lcl_grid, 
lcl_surface, 
lcl_wireframe, 
lcl_parts, 
lcl_total, 
lcl_normals));})(
Pacioli._graphics_parametric_plots_graphics_parametric_plots_make_range(
Pacioli._base_matrix_multiply(
Pacioli._base_matrix_multiply(
Pacioli._const(0), 
Pacioli.fetchValue('_standard_misc', 'pi')), 
Pacioli._unitmat([['radian',1]], [], [], [], [])), 
Pacioli._base_matrix_multiply(
Pacioli._base_matrix_multiply(
Pacioli._const(2), 
Pacioli.fetchValue('_standard_misc', 'pi')), 
Pacioli._unitmat([['radian',1]], [], [], [], [])), 
Pacioli._base_matrix_multiply(
Pacioli._base_matrix_multiply(
Pacioli._const(0), 
Pacioli.fetchValue('_standard_misc', 'pi')), 
Pacioli._unitmat([['radian',1]], [], [], [], [])), 
Pacioli._base_matrix_multiply(
Pacioli._base_matrix_multiply(
Pacioli._const(2), 
Pacioli.fetchValue('_standard_misc', 'pi')), 
Pacioli._unitmat([['radian',1]], [], [], [], []))));})(
function (lcl_u, lcl_v) {  return Pacioli._geometry_geometry_vector3d(
Pacioli._base_matrix_multiply(
Pacioli._base_matrix_multiply(
Pacioli._base_matrix_multiply(
Pacioli._base_matrix_multiply(
lcl_a, 
Pacioli._base_matrix_cos(
Pacioli._base_matrix_multiply(
lcl_b, 
lcl_v))), 
Pacioli._base_matrix_expt(
Pacioli._base_matrix_cos(
Pacioli._base_matrix_multiply(
lcl_c, 
lcl_u)), 
lcl_k)), 
Pacioli._base_matrix_cos(
lcl_v)), 
Pacioli._base_matrix_cos(
lcl_u)), 
Pacioli._base_matrix_multiply(
Pacioli._base_matrix_multiply(
Pacioli._base_matrix_multiply(
Pacioli._base_matrix_multiply(
lcl_a, 
Pacioli._base_matrix_cos(
Pacioli._base_matrix_multiply(
lcl_b, 
lcl_v))), 
Pacioli._base_matrix_expt(
Pacioli._base_matrix_cos(
Pacioli._base_matrix_multiply(
lcl_c, 
lcl_u)), 
lcl_k)), 
Pacioli._base_matrix_sin(
lcl_v)), 
Pacioli._base_matrix_cos(
lcl_u)), 
Pacioli._base_matrix_multiply(
Pacioli._base_matrix_multiply(
Pacioli._base_matrix_multiply(
lcl_a, 
Pacioli._base_matrix_cos(
Pacioli._base_matrix_multiply(
lcl_b, 
lcl_v))), 
Pacioli._base_matrix_expt(
Pacioli._base_matrix_cos(
Pacioli._base_matrix_multiply(
lcl_c, 
lcl_u)), 
lcl_k)), 
Pacioli._base_matrix_sin(
lcl_u)));});
}

Pacioli.surfaces_ellipsoid_scene = function (lcl_a, lcl_b, lcl_c, lcl_n, lcl_m, lcl_d, lcl_grid, lcl_surface, lcl_wireframe, lcl_parts, lcl_total, lcl_normals) {
return (function (lcl_fun) {  return (function (lcl_range) {  return (function (lcl_options) {  return Pacioli.surfaces_build_example_scene(
lcl_fun, 
lcl_range, 
lcl_options);})(
Pacioli._base_base_tuple(
lcl_n, 
lcl_m, 
lcl_d, 
lcl_grid, 
lcl_surface, 
lcl_wireframe, 
lcl_parts, 
lcl_total, 
lcl_normals));})(
Pacioli._graphics_parametric_plots_graphics_parametric_plots_make_range(
Pacioli._base_matrix_multiply(
Pacioli._const(0), 
Pacioli._unitmat([['radian',1]], [], [], [], [])), 
Pacioli._base_matrix_multiply(
Pacioli.fetchValue('_standard_misc', 'pi'), 
Pacioli._unitmat([['radian',1]], [], [], [], [])), 
Pacioli._base_matrix_multiply(
Pacioli._const(0), 
Pacioli._unitmat([['radian',1]], [], [], [], [])), 
Pacioli._base_matrix_multiply(
Pacioli._base_matrix_multiply(
Pacioli._const(2), 
Pacioli.fetchValue('_standard_misc', 'pi')), 
Pacioli._unitmat([['radian',1]], [], [], [], []))));})(
function (lcl_u, lcl_v) {  return Pacioli._geometry_geometry_vector3d(
Pacioli._base_matrix_multiply(
Pacioli._base_matrix_multiply(
lcl_a, 
Pacioli._base_matrix_sin(
lcl_u)), 
Pacioli._base_matrix_cos(
lcl_v)), 
Pacioli._base_matrix_multiply(
Pacioli._base_matrix_multiply(
lcl_b, 
Pacioli._base_matrix_sin(
lcl_u)), 
Pacioli._base_matrix_sin(
lcl_v)), 
Pacioli._base_matrix_multiply(
lcl_c, 
Pacioli._base_matrix_cos(
lcl_u)));});
}

Pacioli.surfaces_alternative_scene = function (lcl_fun, lcl_a, lcl_b, lcl_c, lcl_options) {
return (function (lcl_f) {  return (function (lcl_range) {  return Pacioli.surfaces_build_example_scene(
lcl_f, 
lcl_range, 
lcl_options);})(
Pacioli._graphics_parametric_plots_graphics_parametric_plots_make_range(
Pacioli._base_matrix_negative(
Pacioli._const(5)), 
Pacioli._const(5), 
Pacioli._base_matrix_negative(
Pacioli._const(5)), 
Pacioli._const(5)));})(
function (lcl_u, lcl_v) {  return Pacioli._geometry_geometry_vector3d(
Pacioli._base_matrix_multiply(
Pacioli._base_matrix_multiply(
lcl_a, 
Pacioli._base_matrix_sin(
Pacioli._base_matrix_multiply(
lcl_u, 
Pacioli._standard_matrix_atan(
Pacioli._base_matrix_divide(
lcl_v, 
lcl_u))))), 
Pacioli._base_matrix_sin(
Pacioli._base_matrix_multiply(
lcl_v, 
Pacioli._standard_matrix_atan(
Pacioli._base_matrix_divide(
lcl_v, 
lcl_u))))), 
Pacioli._base_matrix_multiply(
Pacioli._base_matrix_multiply(
lcl_b, 
Pacioli._base_matrix_sin(
Pacioli._base_matrix_multiply(
lcl_u, 
Pacioli._standard_matrix_atan(
Pacioli._base_matrix_divide(
lcl_v, 
lcl_u))))), 
Pacioli._base_matrix_cos(
Pacioli._base_matrix_multiply(
lcl_v, 
Pacioli._standard_matrix_atan(
Pacioli._base_matrix_divide(
lcl_v, 
lcl_u))))), 
Pacioli._base_matrix_multiply(
lcl_c, 
(lcl_fun)(
Pacioli._base_matrix_multiply(
lcl_u, 
Pacioli._standard_matrix_atan(
Pacioli._base_matrix_divide(
lcl_v, 
lcl_u))))));});
}

Pacioli.surfaces_alternative_sphere_scene = function (lcl_a, lcl_b, lcl_c, lcl_n, lcl_m, lcl_d, lcl_grid, lcl_surface, lcl_wireframe, lcl_parts, lcl_total, lcl_normals) {
return Pacioli.surfaces_alternative_scene(
Pacioli.fetchValue('_base_matrix', 'cos'), 
lcl_a, 
lcl_b, 
lcl_c, 
Pacioli._base_base_tuple(
lcl_n, 
lcl_m, 
lcl_d, 
lcl_grid, 
lcl_surface, 
lcl_wireframe, 
lcl_parts, 
lcl_total, 
lcl_normals));
}

Pacioli.surfaces_paraboloid_scene = function (lcl_a, lcl_n, lcl_m, lcl_d, lcl_grid, lcl_surface, lcl_wireframe, lcl_parts, lcl_total, lcl_normals) {
return (function (lcl_f) {  return (function (lcl_range) {  return (function (lcl_options) {  return Pacioli.surfaces_build_example_scene(
lcl_f, 
lcl_range, 
lcl_options);})(
Pacioli._base_base_tuple(
lcl_n, 
lcl_m, 
lcl_d, 
lcl_grid, 
lcl_surface, 
lcl_wireframe, 
lcl_parts, 
lcl_total, 
lcl_normals));})(
Pacioli._graphics_parametric_plots_graphics_parametric_plots_make_range(
Pacioli._base_matrix_multiply(
Pacioli._const(0), 
Pacioli._unitmat([['metre',1]], [], [], [], [])), 
Pacioli._base_matrix_multiply(
Pacioli._const(5), 
Pacioli._unitmat([['metre',1]], [], [], [], [])), 
Pacioli._base_matrix_multiply(
Pacioli._const(0), 
Pacioli._unitmat([['radian',1]], [], [], [], [])), 
Pacioli._base_matrix_multiply(
Pacioli._base_matrix_multiply(
Pacioli._const(2), 
Pacioli.fetchValue('_standard_misc', 'pi')), 
Pacioli._unitmat([['radian',1]], [], [], [], []))));})(
function (lcl_u, lcl_v) {  return Pacioli._geometry_geometry_vector3d(
Pacioli._base_matrix_multiply(
lcl_u, 
Pacioli._base_matrix_cos(
lcl_v)), 
Pacioli._base_matrix_multiply(
lcl_u, 
Pacioli._base_matrix_sin(
lcl_v)), 
Pacioli._base_matrix_multiply(
lcl_a, 
(function (lcl_multiply4) {  return Pacioli._base_matrix_multiply(
lcl_multiply4, 
lcl_multiply4);})(
lcl_u)));});
}

Pacioli.surfaces_moebius_scene = function (lcl_a, lcl_c, lcl_n, lcl_m, lcl_d, lcl_grid, lcl_surface, lcl_wireframe, lcl_parts, lcl_total, lcl_normals) {
return (function (lcl_f) {  return (function (lcl_range) {  return (function (lcl_options) {  return (function (lcl_u) {  return (function (lcl_v) {  return (function (lcl_du) {  return (function (lcl_dv) {  return (function (lcl_plot_path) {  return (() => {
let lcl_scene;
lcl_scene = Pacioli.surfaces_build_example_scene(
lcl_f, 
lcl_range, 
lcl_options);
lcl_scene = (lcl_plot_path)(
lcl_u, 
lcl_v, 
lcl_du, 
Pacioli._base_matrix_multiply(
Pacioli._const(0), 
lcl_dv), 
Pacioli._base_matrix_multiply(
Pacioli._const(2), 
lcl_n), 
"orange", 
lcl_scene);
lcl_scene = (lcl_plot_path)(
lcl_u, 
Pacioli._base_matrix_sum(
lcl_v, 
Pacioli._base_matrix_multiply(
lcl_n, 
lcl_dv)), 
lcl_du, 
Pacioli._base_matrix_multiply(
Pacioli._const(0), 
lcl_dv), 
Pacioli._base_matrix_multiply(
Pacioli._const(2), 
lcl_n), 
"orange", 
lcl_scene);
lcl_scene = (lcl_plot_path)(
lcl_u, 
lcl_v, 
lcl_du, 
lcl_dv, 
lcl_n, 
"purple", 
lcl_scene);
lcl_scene = (lcl_plot_path)(
lcl_u, 
Pacioli._base_matrix_sum(
lcl_v, 
Pacioli._base_matrix_multiply(
lcl_n, 
lcl_dv)), 
lcl_du, 
Pacioli._base_matrix_negative(
lcl_dv), 
lcl_n, 
"blue", 
lcl_scene);
return lcl_scene;


})();})(
function (lcl_u0, lcl_v0, lcl_du, lcl_dv, lcl_n, lcl_color, lcl_scene) {  return (function (lcl_path_options) {  return Pacioli._graphics_parametric_plots_graphics_parametric_plots_plot_parametric_path(
lcl_f, 
lcl_u0, 
lcl_v0, 
lcl_du, 
lcl_dv, 
lcl_path_options, 
lcl_scene);})(
Pacioli._graphics_parametric_plots_graphics_parametric_plots_make_parametric_plot_options(
lcl_n, 
lcl_m, 
Pacioli._const(0.01), 
lcl_d, 
lcl_parts, 
lcl_total, 
lcl_normals, 
lcl_wireframe, 
Pacioli.fetchValue('surfaces', 'MATERIAL'), 
Pacioli._graphics_color_make_color(
lcl_color), 
Pacioli.fetchValue('surfaces', 'DELTA_COLOR'), 
Pacioli.fetchValue('surfaces', 'NORMAL_COLOR')));});})(
Pacioli._base_matrix_divide(
Pacioli._graphics_parametric_plots_graphics_parametric_plots_range_height(
lcl_range), 
lcl_n));})(
Pacioli._base_matrix_divide(
Pacioli._graphics_parametric_plots_graphics_parametric_plots_range_width(
lcl_range), 
lcl_n));})(
Pacioli._graphics_parametric_plots_graphics_parametric_plots_range_vstart(
lcl_range));})(
Pacioli._graphics_parametric_plots_graphics_parametric_plots_range_ustart(
lcl_range));})(
(function (lcl_arrows) {  return Pacioli._base_base_tuple(
lcl_n, 
lcl_m, 
lcl_d, 
lcl_grid, 
lcl_surface, 
lcl_wireframe, 
(lcl_arrows ? lcl_parts : false ), 
(lcl_arrows ? lcl_total : false ), 
(lcl_arrows ? lcl_normals : false ));})(
(lcl_surface ? true : lcl_grid )));})(
Pacioli._graphics_parametric_plots_graphics_parametric_plots_make_range(
Pacioli._base_matrix_negative(
Pacioli._base_matrix_multiply(
Pacioli.fetchValue('_standard_misc', 'pi'), 
Pacioli._unitmat([['radian',1]], [], [], [], []))), 
Pacioli._base_matrix_multiply(
Pacioli.fetchValue('_standard_misc', 'pi'), 
Pacioli._unitmat([['radian',1]], [], [], [], [])), 
Pacioli._base_matrix_negative(
Pacioli._base_matrix_multiply(
Pacioli._const(0.5), 
Pacioli._unitmat([['metre',1]], [], [], [], []))), 
Pacioli._base_matrix_multiply(
Pacioli._const(0.5), 
Pacioli._unitmat([['metre',1]], [], [], [], []))));})(
function (lcl_u, lcl_v) {  return Pacioli._geometry_geometry_vector3d(
Pacioli._base_matrix_multiply(
Pacioli._base_matrix_multiply(
lcl_a, 
Pacioli._base_matrix_cos(
lcl_u)), 
Pacioli._base_matrix_sum(
lcl_c, 
Pacioli._base_matrix_multiply(
Pacioli._base_matrix_cos(
Pacioli._base_matrix_divide(
lcl_u, 
Pacioli._const(2))), 
lcl_v))), 
Pacioli._base_matrix_multiply(
Pacioli._base_matrix_multiply(
lcl_a, 
Pacioli._base_matrix_sin(
lcl_u)), 
Pacioli._base_matrix_sum(
lcl_c, 
Pacioli._base_matrix_multiply(
Pacioli._base_matrix_cos(
Pacioli._base_matrix_divide(
lcl_u, 
Pacioli._const(2))), 
lcl_v))), 
Pacioli._base_matrix_multiply(
Pacioli._base_matrix_multiply(
lcl_a, 
Pacioli._base_matrix_sin(
Pacioli._base_matrix_divide(
lcl_u, 
Pacioli._const(2)))), 
lcl_v));});
}

Pacioli.surfaces_saddle_scene = function (lcl_a, lcl_b, lcl_n, lcl_m, lcl_d, lcl_grid, lcl_surface, lcl_wireframe, lcl_parts, lcl_total, lcl_normals) {
return (function (lcl_f) {  return (function (lcl_range) {  return (function (lcl_options) {  return Pacioli.surfaces_build_example_scene(
lcl_f, 
lcl_range, 
lcl_options);})(
Pacioli._base_base_tuple(
lcl_n, 
lcl_m, 
lcl_d, 
lcl_grid, 
lcl_surface, 
lcl_wireframe, 
lcl_parts, 
lcl_total, 
lcl_normals));})(
Pacioli._graphics_parametric_plots_graphics_parametric_plots_make_range(
Pacioli._base_matrix_negative(
Pacioli._base_matrix_multiply(
Pacioli._const(5), 
Pacioli._unitmat([['metre',1]], [], [], [], []))), 
Pacioli._base_matrix_multiply(
Pacioli._const(5), 
Pacioli._unitmat([['metre',1]], [], [], [], [])), 
Pacioli._base_matrix_negative(
Pacioli._base_matrix_multiply(
Pacioli._const(5), 
Pacioli._unitmat([['metre',1]], [], [], [], []))), 
Pacioli._base_matrix_multiply(
Pacioli._const(5), 
Pacioli._unitmat([['metre',1]], [], [], [], []))));})(
function (lcl_u, lcl_v) {  return Pacioli._geometry_geometry_vector3d(
lcl_u, 
lcl_v, 
Pacioli._base_matrix_sum(
Pacioli._base_matrix_multiply(
lcl_a, 
(function (lcl_multiply5) {  return Pacioli._base_matrix_multiply(
lcl_multiply5, 
lcl_multiply5);})(
lcl_u)), 
Pacioli._base_matrix_multiply(
lcl_b, 
(function (lcl_multiply6) {  return Pacioli._base_matrix_multiply(
lcl_multiply6, 
lcl_multiply6);})(
lcl_v))));});
}

Pacioli.surfaces_cone_scene = function (lcl_h, lcl_r, lcl_n, lcl_m, lcl_d, lcl_grid, lcl_surface, lcl_wireframe, lcl_parts, lcl_total, lcl_normals) {
return (function (lcl_f) {  return (function (lcl_range) {  return (function (lcl_options) {  return Pacioli.surfaces_build_example_scene(
lcl_f, 
lcl_range, 
lcl_options);})(
Pacioli._base_base_tuple(
lcl_n, 
lcl_m, 
lcl_d, 
lcl_grid, 
lcl_surface, 
lcl_wireframe, 
lcl_parts, 
lcl_total, 
lcl_normals));})(
Pacioli._graphics_parametric_plots_graphics_parametric_plots_make_range(
Pacioli._base_matrix_multiply(
Pacioli._const(0), 
lcl_h), 
Pacioli._base_matrix_multiply(
Pacioli._const(2), 
lcl_h), 
Pacioli._base_matrix_multiply(
Pacioli._base_matrix_multiply(
Pacioli._const(0), 
Pacioli.fetchValue('_standard_misc', 'pi')), 
Pacioli._unitmat([['radian',1]], [], [], [], [])), 
Pacioli._base_matrix_multiply(
Pacioli._base_matrix_multiply(
Pacioli._const(2), 
Pacioli.fetchValue('_standard_misc', 'pi')), 
Pacioli._unitmat([['radian',1]], [], [], [], []))));})(
function (lcl_u, lcl_v) {  return Pacioli._geometry_geometry_vector3d(
Pacioli._base_matrix_multiply(
Pacioli._base_matrix_divide(
Pacioli._base_matrix_multiply(
lcl_r, 
Pacioli._base_matrix_minus(
lcl_h, 
lcl_u)), 
lcl_h), 
Pacioli._base_matrix_cos(
lcl_v)), 
Pacioli._base_matrix_multiply(
Pacioli._base_matrix_divide(
Pacioli._base_matrix_multiply(
lcl_r, 
Pacioli._base_matrix_minus(
lcl_h, 
lcl_u)), 
lcl_h), 
Pacioli._base_matrix_sin(
lcl_v)), 
Pacioli._base_matrix_minus(
lcl_u, 
lcl_h));});
}

Pacioli.surfaces_plane_scene = function (lcl_a, lcl_b, lcl_c, lcl_n, lcl_m, lcl_d, lcl_grid, lcl_surface, lcl_wireframe, lcl_parts, lcl_total, lcl_normals) {
return (function (lcl_f) {  return (function (lcl_range) {  return (function (lcl_options) {  return Pacioli.surfaces_build_example_scene(
lcl_f, 
lcl_range, 
lcl_options);})(
Pacioli._base_base_tuple(
lcl_n, 
lcl_m, 
lcl_d, 
lcl_grid, 
lcl_surface, 
lcl_wireframe, 
lcl_parts, 
lcl_total, 
lcl_normals));})(
Pacioli._graphics_parametric_plots_graphics_parametric_plots_make_range(
Pacioli._base_matrix_negative(
Pacioli._base_matrix_multiply(
Pacioli._const(8), 
Pacioli._unitmat([['metre',1]], [], [], [], []))), 
Pacioli._base_matrix_multiply(
Pacioli._const(8), 
Pacioli._unitmat([['metre',1]], [], [], [], [])), 
Pacioli._base_matrix_negative(
Pacioli._base_matrix_multiply(
Pacioli._const(8), 
Pacioli._unitmat([['metre',1]], [], [], [], []))), 
Pacioli._base_matrix_multiply(
Pacioli._const(8), 
Pacioli._unitmat([['metre',1]], [], [], [], []))));})(
function (lcl_u, lcl_v) {  return Pacioli._geometry_geometry_vector3d(
lcl_u, 
lcl_v, 
Pacioli._base_matrix_sum(
Pacioli._base_matrix_sum(
lcl_a, 
Pacioli._base_matrix_multiply(
lcl_b, 
lcl_u)), 
Pacioli._base_matrix_multiply(
lcl_c, 
lcl_v)));});
}

Pacioli.surfaces_alternative_cone_scene = function (lcl_a, lcl_b, lcl_c, lcl_n, lcl_m, lcl_d, lcl_grid, lcl_surface, lcl_wireframe, lcl_parts, lcl_total, lcl_normals) {
return Pacioli.surfaces_alternative_scene(
Pacioli.fetchValue('_base_matrix', 'sin'), 
lcl_a, 
lcl_b, 
lcl_c, 
Pacioli._base_base_tuple(
lcl_n, 
lcl_m, 
lcl_d, 
lcl_grid, 
lcl_surface, 
lcl_wireframe, 
lcl_parts, 
lcl_total, 
lcl_normals));
}

Pacioli.surfaces_simple_wave_scene = function (lcl_a, lcl_c, lcl_n, lcl_m, lcl_d, lcl_grid, lcl_surface, lcl_wireframe, lcl_parts, lcl_total, lcl_normals) {
return (function (lcl_f) {  return (function (lcl_range) {  return (function (lcl_options) {  return Pacioli.surfaces_build_example_scene(
lcl_f, 
lcl_range, 
lcl_options);})(
Pacioli._base_base_tuple(
lcl_n, 
lcl_m, 
lcl_d, 
lcl_grid, 
lcl_surface, 
lcl_wireframe, 
lcl_parts, 
lcl_total, 
lcl_normals));})(
Pacioli._graphics_parametric_plots_graphics_parametric_plots_make_range(
Pacioli._base_matrix_negative(
Pacioli._base_matrix_multiply(
Pacioli._const(8), 
Pacioli._unitmat([['metre',1]], [], [], [], []))), 
Pacioli._base_matrix_multiply(
Pacioli._const(8), 
Pacioli._unitmat([['metre',1]], [], [], [], [])), 
Pacioli._base_matrix_negative(
Pacioli._base_matrix_multiply(
Pacioli._const(8), 
Pacioli._unitmat([['metre',1]], [], [], [], []))), 
Pacioli._base_matrix_multiply(
Pacioli._const(8), 
Pacioli._unitmat([['metre',1]], [], [], [], []))));})(
function (lcl_u, lcl_v) {  return (function (lcl_r) {  return Pacioli._geometry_geometry_vector3d(
lcl_u, 
lcl_v, 
Pacioli._base_matrix_multiply(
lcl_a, 
Pacioli._base_matrix_cos(
Pacioli._base_matrix_multiply(
lcl_v, 
lcl_c))));})(
Pacioli._base_matrix_sqrt(
Pacioli._base_matrix_sum(
(function (lcl_multiply0) {  return Pacioli._base_matrix_multiply(
lcl_multiply0, 
lcl_multiply0);})(
lcl_u), 
(function (lcl_multiply1) {  return Pacioli._base_matrix_multiply(
lcl_multiply1, 
lcl_multiply1);})(
lcl_v))));});
}

Pacioli.surfaces_torus_scene = function (lcl_major, lcl_minor, lcl_n, lcl_m, lcl_d, lcl_grid, lcl_surface, lcl_wireframe, lcl_parts, lcl_total, lcl_normals) {
return (function (lcl_fun) {  return (function (lcl_range) {  return (function (lcl_options) {  return Pacioli.surfaces_build_example_scene(
lcl_fun, 
lcl_range, 
lcl_options);})(
Pacioli._base_base_tuple(
lcl_n, 
lcl_m, 
lcl_d, 
lcl_grid, 
lcl_surface, 
lcl_wireframe, 
lcl_parts, 
lcl_total, 
lcl_normals));})(
Pacioli._graphics_parametric_plots_graphics_parametric_plots_make_range(
Pacioli._base_matrix_multiply(
Pacioli._const(0), 
Pacioli._unitmat([['radian',1]], [], [], [], [])), 
Pacioli._base_matrix_multiply(
Pacioli._base_matrix_multiply(
Pacioli._const(2), 
Pacioli.fetchValue('_standard_misc', 'pi')), 
Pacioli._unitmat([['radian',1]], [], [], [], [])), 
Pacioli._base_matrix_multiply(
Pacioli._const(0), 
Pacioli._unitmat([['radian',1]], [], [], [], [])), 
Pacioli._base_matrix_multiply(
Pacioli._base_matrix_multiply(
Pacioli._const(2), 
Pacioli.fetchValue('_standard_misc', 'pi')), 
Pacioli._unitmat([['radian',1]], [], [], [], []))));})(
function (lcl_u, lcl_v) {  return Pacioli._geometry_geometry_vector3d(
Pacioli._base_matrix_multiply(
Pacioli._base_matrix_sum(
lcl_major, 
Pacioli._base_matrix_multiply(
lcl_minor, 
Pacioli._base_matrix_cos(
lcl_u))), 
Pacioli._base_matrix_sin(
lcl_v)), 
Pacioli._base_matrix_multiply(
Pacioli._base_matrix_sum(
lcl_major, 
Pacioli._base_matrix_multiply(
lcl_minor, 
Pacioli._base_matrix_cos(
lcl_u))), 
Pacioli._base_matrix_cos(
lcl_v)), 
Pacioli._base_matrix_multiply(
lcl_minor, 
Pacioli._base_matrix_sin(
lcl_u)));});
}

Pacioli.compute_surfaces_PATH_COLOR = function () {
return Pacioli._graphics_color_make_color(
"red");
}
