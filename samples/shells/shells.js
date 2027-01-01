Pacioli.compute_sbase_radian = function () {
return {definition: Pacioli._dimnum(1, []), symbol: "rad"}

}

Pacioli.compute_index__geometry_geometry_Geom3 = function () {
return Pacioli._index('index__geometry_geometry_Geom3', 'Geom3', Pacioli.tagList([ "x","y","z" ]))
}

Pacioli.model_make_shell = function (lcl_settings, lcl_body, lcl_meshes) {
return Pacioli._base_base_tuple(
lcl_settings, 
lcl_body, 
lcl_meshes);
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

Pacioli.compute__geometry_geometry_basis3d = function () {
return Pacioli._base_base_tuple(
Pacioli._standard_matrix_delta(
Pacioli._coords(0,3,[['x','index__geometry_geometry_Geom3']])), 
Pacioli._standard_matrix_delta(
Pacioli._coords(1,3,[['y','index__geometry_geometry_Geom3']])), 
Pacioli._standard_matrix_delta(
Pacioli._coords(2,3,[['z','index__geometry_geometry_Geom3']])));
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

Pacioli._standard_matrix_normalized = function (lcl_x) {
return Pacioli._base_matrix_scale_down(
lcl_x, 
Pacioli._base_matrix_magnitude(
Pacioli._standard_matrix_norm(
lcl_x)));
}

Pacioli.curve_compute_rotation = function (lcl_left, lcl_top, lcl_right, lcl_bottom) {
return Pacioli._base_base_apply(
function (lcl_ex, lcl_ey, lcl_ez) {  return (function (lcl_width) {  return (function (lcl_height) {  return Pacioli._base_matrix_magnitude(
Pacioli._base_matrix_sum(
Pacioli._base_matrix_sum(
Pacioli._base_matrix_mmult(
Pacioli._standard_matrix_normalized(
lcl_width), 
Pacioli._base_matrix_transpose(
lcl_ex)), 
Pacioli._base_matrix_mmult(
Pacioli._standard_matrix_normalized(
Pacioli._geometry_geometry_perpendicular(
lcl_width, 
lcl_height)), 
Pacioli._base_matrix_transpose(
lcl_ey))), 
Pacioli._base_matrix_mmult(
Pacioli._standard_matrix_normalized(
lcl_height), 
Pacioli._base_matrix_transpose(
lcl_ez))));})(
Pacioli._base_matrix_minus(
lcl_top, 
lcl_bottom));})(
Pacioli._base_matrix_minus(
lcl_right, 
lcl_left));}, 
Pacioli.fetchValue('_geometry_geometry', 'basis3d'));
}

Pacioli.curve_curve_rotation = function (lcl_curve, lcl_landmarks) {
return Pacioli.curve_compute_rotation(
Pacioli._base_list_nth(
Pacioli._base_list_nth(
Pacioli._const(0), 
lcl_landmarks), 
lcl_curve), 
Pacioli._base_list_nth(
Pacioli._base_list_nth(
Pacioli._const(1), 
lcl_landmarks), 
lcl_curve), 
Pacioli._base_list_nth(
Pacioli._base_list_nth(
Pacioli._const(2), 
lcl_landmarks), 
lcl_curve), 
Pacioli._base_list_nth(
Pacioli._base_list_nth(
Pacioli._const(3), 
lcl_landmarks), 
lcl_curve));
}

Pacioli.model_with_settings_landmarks = function (lcl_landmarks, lcl_record) {
return Pacioli._base_base_apply(
function (lcl_initial, lcl_gvm, lcl_factor, lcl_nr_ticks, lcl__) {  return Pacioli._base_base_tuple(
lcl_initial, 
lcl_gvm, 
lcl_factor, 
lcl_nr_ticks, 
lcl_landmarks);}, 
lcl_record);
}

Pacioli.model_borders = function (lcl_coords) {
return (function (lcl_indices) {  return (function (lcl_x_less) {  return (function (lcl_y_less) {  return (function (lcl_left) {  return (function (lcl_top) {  return (function (lcl_right) {  return (function (lcl_bottom) {  return Pacioli.tagList([lcl_left, 
lcl_top, 
lcl_right, 
lcl_bottom]);})(
Pacioli._base_list_fold_list(
function (lcl_i, lcl_j) {  return ((lcl_y_less)(
Pacioli._base_list_nth(
lcl_i, 
lcl_coords), 
Pacioli._base_list_nth(
lcl_j, 
lcl_coords)) ? lcl_j : lcl_i );}, 
lcl_indices));})(
Pacioli._base_list_fold_list(
function (lcl_i, lcl_j) {  return ((lcl_x_less)(
Pacioli._base_list_nth(
lcl_i, 
lcl_coords), 
Pacioli._base_list_nth(
lcl_j, 
lcl_coords)) ? lcl_j : lcl_i );}, 
lcl_indices));})(
Pacioli._base_list_fold_list(
function (lcl_i, lcl_j) {  return ((lcl_y_less)(
Pacioli._base_list_nth(
lcl_i, 
lcl_coords), 
Pacioli._base_list_nth(
lcl_j, 
lcl_coords)) ? lcl_i : lcl_j );}, 
lcl_indices));})(
Pacioli._base_list_fold_list(
function (lcl_i, lcl_j) {  return ((lcl_x_less)(
Pacioli._base_list_nth(
lcl_i, 
lcl_coords), 
Pacioli._base_list_nth(
lcl_j, 
lcl_coords)) ? lcl_i : lcl_j );}, 
lcl_indices));})(
function (lcl_a, lcl_b) {  return Pacioli._base_base_apply(
function (lcl__14, lcl_ay) {  return Pacioli._base_base_apply(
function (lcl__13, lcl_by) {  return Pacioli._base_matrix_less(
lcl_ay, 
lcl_by);}, 
lcl_b);}, 
lcl_a);});})(
function (lcl_a, lcl_b) {  return Pacioli._base_base_apply(
function (lcl_ax, lcl__12) {  return Pacioli._base_base_apply(
function (lcl_bx, lcl__11) {  return Pacioli._base_matrix_less(
lcl_ax, 
lcl_bx);}, 
lcl_b);}, 
lcl_a);});})(
Pacioli._base_list_naturals(
Pacioli._base_list_list_size(
lcl_coords)));
}

Pacioli.curve_curve_reverse = function (lcl_curve) {
return Pacioli._base_list_reverse(
lcl_curve);
}

Pacioli.curve_make_curve = function (lcl_vs) {
return Pacioli._base_list_append(
lcl_vs, 
Pacioli.tagList([Pacioli._base_list_head(
lcl_vs)]));
}

Pacioli.curve_as_curve = function (lcl_vs) {
return lcl_vs;
}

Pacioli.info_info_body_volume = function (lcl_record) {
return Pacioli._base_base_apply(
function (lcl_aperture_area, lcl_body_area_growth, lcl_body_area, lcl_body_volume_growth, lcl_body_volume) {  return lcl_body_volume;}, 
lcl_record);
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

Pacioli.info_info_body_area = function (lcl_record) {
return Pacioli._base_base_apply(
function (lcl_aperture_area, lcl_body_area_growth, lcl_body_area, lcl_body_volume_growth, lcl_body_volume) {  return lcl_body_area;}, 
lcl_record);
}

Pacioli.model_shell_settings = function (lcl_record) {
return Pacioli._base_base_apply(
function (lcl_settings, lcl_body, lcl_meshes) {  return lcl_settings;}, 
lcl_record);
}

Pacioli.model_settings_initial = function (lcl_record) {
return Pacioli._base_base_apply(
function (lcl_initial, lcl_gvm, lcl_factor, lcl_nr_ticks, lcl_landmarks) {  return lcl_initial;}, 
lcl_record);
}

Pacioli.curve_curve_nth = function (lcl_i, lcl_curve) {
return Pacioli._base_list_nth(
lcl_i, 
lcl_curve);
}

Pacioli.model_shell_unit = function (lcl_shell) {
return Pacioli._base_matrix_scalar_unit(
Pacioli.curve_curve_nth(
Pacioli._const(0), 
Pacioli.model_settings_initial(
Pacioli.model_shell_settings(
lcl_shell))));
}

Pacioli.info_make_info = function (lcl_aperture_area, lcl_body_area_growth, lcl_body_area, lcl_body_volume_growth, lcl_body_volume) {
return Pacioli._base_base_tuple(
lcl_aperture_area, 
lcl_body_area_growth, 
lcl_body_area, 
lcl_body_volume_growth, 
lcl_body_volume);
}

Pacioli.info_empty_shell_info = function (lcl_shell) {
return (function (lcl_u) {  return Pacioli.info_make_info(
Pacioli.tagList([Pacioli._base_matrix_multiply(
Pacioli._const(0), 
(function (lcl_multiply0) {  return Pacioli._base_matrix_multiply(
lcl_multiply0, 
lcl_multiply0);})(
lcl_u))]), 
Pacioli.tagList([Pacioli._base_matrix_multiply(
Pacioli._const(0), 
(function (lcl_multiply1) {  return Pacioli._base_matrix_multiply(
lcl_multiply1, 
lcl_multiply1);})(
lcl_u))]), 
Pacioli.tagList([Pacioli._base_matrix_multiply(
Pacioli._const(0), 
(function (lcl_multiply2) {  return Pacioli._base_matrix_multiply(
lcl_multiply2, 
lcl_multiply2);})(
lcl_u))]), 
Pacioli.tagList([Pacioli._base_matrix_multiply(
Pacioli._const(0), 
(function (lcl_multiply3) {  return Pacioli._base_matrix_multiply(
Pacioli._base_matrix_multiply(
lcl_multiply3, 
lcl_multiply3), 
lcl_multiply3);})(
lcl_u))]), 
Pacioli.tagList([Pacioli._base_matrix_multiply(
Pacioli._const(0), 
(function (lcl_multiply4) {  return Pacioli._base_matrix_multiply(
Pacioli._base_matrix_multiply(
lcl_multiply4, 
lcl_multiply4), 
lcl_multiply4);})(
lcl_u))]));})(
Pacioli.model_shell_unit(
lcl_shell));
}

Pacioli._geometry_geometry_signed_volume = function (lcl_x, lcl_y, lcl_z) {
return Pacioli._base_matrix_divide(
Pacioli._standard_matrix_inner(
lcl_x, 
Pacioli._geometry_geometry_cross(
lcl_y, 
lcl_z)), 
Pacioli._const(6));
}

Pacioli.model_with_settings_gvm = function (lcl_gvm, lcl_record) {
return Pacioli._base_base_apply(
function (lcl_initial, lcl__, lcl_factor, lcl_nr_ticks, lcl_landmarks) {  return Pacioli._base_base_tuple(
lcl_initial, 
lcl_gvm, 
lcl_factor, 
lcl_nr_ticks, 
lcl_landmarks);}, 
lcl_record);
}

Pacioli.model_with_shell_settings = function (lcl_settings, lcl_record) {
return Pacioli._base_base_apply(
function (lcl__, lcl_body, lcl_meshes) {  return Pacioli._base_base_tuple(
lcl_settings, 
lcl_body, 
lcl_meshes);}, 
lcl_record);
}

Pacioli.model_settings_gvm = function (lcl_record) {
return Pacioli._base_base_apply(
function (lcl_initial, lcl_gvm, lcl_factor, lcl_nr_ticks, lcl_landmarks) {  return lcl_gvm;}, 
lcl_record);
}

Pacioli.model_logistic = function (lcl_r, lcl_t, lcl_k, lcl_y) {
return Pacioli._base_matrix_divide(
Pacioli._base_matrix_multiply(
lcl_k, 
lcl_y), 
Pacioli._base_matrix_sum(
Pacioli._base_matrix_multiply(
Pacioli._base_matrix_minus(
lcl_k, 
lcl_y), 
Pacioli._base_matrix_exp(
Pacioli._base_matrix_negative(
Pacioli._base_matrix_multiply(
lcl_r, 
lcl_t)))), 
lcl_y));
}

Pacioli.model_growth_factor = function (lcl_t, lcl_growth_constant, lcl_nr_ticks) {
return (function (lcl_r) {  return (function (lcl_k) {  return (Pacioli._base_base_equal(
lcl_r, 
Pacioli._const(0)) ? Pacioli._const(1) : Pacioli._base_matrix_divide(
Pacioli._base_matrix_minus(
Pacioli.model_logistic(
lcl_r, 
Pacioli._base_matrix_sum(
lcl_t, 
Pacioli._const(1)), 
lcl_k, 
Pacioli._const(1)), 
Pacioli.model_logistic(
lcl_r, 
lcl_t, 
lcl_k, 
Pacioli._const(1))), 
Pacioli._base_matrix_minus(
Pacioli.model_logistic(
lcl_r, 
Pacioli._const(1), 
lcl_k, 
Pacioli._const(1)), 
Pacioli.model_logistic(
lcl_r, 
Pacioli._const(0), 
lcl_k, 
Pacioli._const(1)))) );})(
Pacioli._base_matrix_multiply(
Pacioli._const(2), 
Pacioli._base_matrix_exp(
Pacioli._base_matrix_divide(
Pacioli._base_matrix_multiply(
lcl_r, 
lcl_nr_ticks), 
Pacioli._const(2)))));})(
Pacioli._base_matrix_ln(
lcl_growth_constant));
}

Pacioli.model_growth_factors = function (lcl_growth_constant, lcl_n) {
return (function (lcl__c_accu1) {  return Pacioli._base_list_loop_list(
lcl__c_accu1, 
function (lcl__c_accu0, lcl_t) {  return Pacioli._base_system__add_mut(
lcl__c_accu0, 
Pacioli.model_growth_factor(
lcl_t, 
lcl_growth_constant, 
lcl_n));}, 
Pacioli._base_list_naturals(
lcl_n));})(
Pacioli._base_list_empty_list(
));
}

Pacioli.curve_curve_surface = function (lcl_curve) {
return (function (lcl_n) {  return (Pacioli._base_matrix_less(
lcl_n, 
Pacioli._const(3)) ? Pacioli._base_list_empty_list(
) : (function (lcl_first) {  return (function (lcl__c_accu3) {  return Pacioli._base_list_loop_list(
lcl__c_accu3, 
function (lcl__c_accu2, lcl_i) {  return Pacioli._base_system__add_mut(
lcl__c_accu2, 
Pacioli._base_base_tuple(
lcl_first, 
Pacioli._base_list_nth(
Pacioli._base_matrix_sum(
lcl_i, 
Pacioli._const(1)), 
lcl_curve), 
Pacioli._base_list_nth(
Pacioli._base_matrix_sum(
lcl_i, 
Pacioli._const(2)), 
lcl_curve)));}, 
Pacioli._base_list_naturals(
Pacioli._base_matrix_minus(
lcl_n, 
Pacioli._const(2))));})(
Pacioli._base_list_empty_list(
));})(
Pacioli._base_list_nth(
Pacioli._const(0), 
lcl_curve)) );})(
Pacioli._base_matrix_minus(
Pacioli._base_list_list_size(
lcl_curve), 
Pacioli._const(1)));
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

Pacioli._graphics_mesh_face = function (lcl_i, lcl_j, lcl_k) {
return Pacioli._base_base_tuple(
lcl_i, 
lcl_j, 
lcl_k);
}

Pacioli._graphics_color_make_color = function (lcl_color) {
return lcl_color;
}

Pacioli.compute_curve_SEGMENT_VERTEX_COLOR = function () {
return Pacioli._graphics_color_make_color(
"steelblue");
}

Pacioli._graphics_mesh_vertex = function (lcl_vec, lcl_color) {
return Pacioli._base_base_tuple(
lcl_vec, 
lcl_color);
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

Pacioli.curve_segment_mesh = function (lcl_curvea, lcl_curveb) {
return (function (lcl_n) {  return Pacioli._graphics_mesh_with_mesh_material(
"Normal", 
Pacioli._graphics_mesh_default_mesh(
(function (lcl__c_accu5) {  return Pacioli._base_list_loop_list(
lcl__c_accu5, 
function (lcl__c_accu4, lcl_v) {  return Pacioli._base_system__add_mut(
lcl__c_accu4, 
Pacioli._graphics_mesh_vertex(
lcl_v, 
Pacioli.fetchValue('curve', 'SEGMENT_VERTEX_COLOR')));}, 
Pacioli._base_list_append(
lcl_curvea, 
lcl_curveb));})(
Pacioli._base_list_empty_list(
)), 
(function (lcl__c_accu8) {  return Pacioli._base_list_loop_list(
lcl__c_accu8, 
function (lcl__c_accu7, lcl_i) {  return (function (lcl_a) {  return (function (lcl_b) {  return (function (lcl_c) {  return (function (lcl_d) {  return Pacioli._base_list_loop_list(
lcl__c_accu7, 
function (lcl__c_accu6, lcl_f) {  return Pacioli._base_system__add_mut(
lcl__c_accu6, 
lcl_f);}, 
Pacioli.tagList([Pacioli._graphics_mesh_face(
lcl_a, 
lcl_b, 
lcl_c), 
Pacioli._graphics_mesh_face(
lcl_a, 
lcl_c, 
lcl_d)]));})(
Pacioli._base_matrix_sum(
lcl_n, 
Pacioli._base_matrix_mod(
lcl_i, 
lcl_n)));})(
Pacioli._base_matrix_sum(
lcl_n, 
Pacioli._base_matrix_mod(
Pacioli._base_matrix_sum(
lcl_i, 
Pacioli._const(1)), 
lcl_n)));})(
Pacioli._base_matrix_mod(
Pacioli._base_matrix_sum(
lcl_i, 
Pacioli._const(1)), 
lcl_n));})(
lcl_i);}, 
Pacioli._base_list_naturals(
lcl_n));})(
Pacioli._base_list_empty_list(
))));})(
Pacioli._base_list_list_size(
lcl_curvea));
}

Pacioli.model_with_shell_meshes = function (lcl_meshes, lcl_record) {
return Pacioli._base_base_apply(
function (lcl_settings, lcl_body, lcl__) {  return Pacioli._base_base_tuple(
lcl_settings, 
lcl_body, 
lcl_meshes);}, 
lcl_record);
}

Pacioli.model_settings_nr_ticks = function (lcl_record) {
return Pacioli._base_base_apply(
function (lcl_initial, lcl_gvm, lcl_factor, lcl_nr_ticks, lcl_landmarks) {  return lcl_nr_ticks;}, 
lcl_record);
}

Pacioli.model_shell_full_size = function (lcl_shell) {
return Pacioli.model_settings_nr_ticks(
Pacioli.model_shell_settings(
lcl_shell));
}

Pacioli.model_last = function (lcl_x) {
return Pacioli._base_list_nth(
Pacioli._base_matrix_minus(
Pacioli._base_list_list_size(
lcl_x), 
Pacioli._const(1)), 
lcl_x);
}

Pacioli.model_with_settings_factor = function (lcl_factor, lcl_record) {
return Pacioli._base_base_apply(
function (lcl_initial, lcl_gvm, lcl__, lcl_nr_ticks, lcl_landmarks) {  return Pacioli._base_base_tuple(
lcl_initial, 
lcl_gvm, 
lcl_factor, 
lcl_nr_ticks, 
lcl_landmarks);}, 
lcl_record);
}

Pacioli.model_with_shell_body = function (lcl_body, lcl_record) {
return Pacioli._base_base_apply(
function (lcl_settings, lcl__, lcl_meshes) {  return Pacioli._base_base_tuple(
lcl_settings, 
lcl_body, 
lcl_meshes);}, 
lcl_record);
}

Pacioli._geometry_geometry_matrix3d = function (lcl_a, lcl_b, lcl_c, lcl_d, lcl_e, lcl_f, lcl_g, lcl_h, lcl_i) {
return (function (lcl_x) {  return (function (lcl_y) {  return (function (lcl_z) {  return Pacioli._base_matrix_make_matrix(
Pacioli.tagList([Pacioli._base_base_tuple(
lcl_x, 
lcl_x, 
lcl_a), 
Pacioli._base_base_tuple(
lcl_x, 
lcl_y, 
lcl_b), 
Pacioli._base_base_tuple(
lcl_x, 
lcl_z, 
lcl_c), 
Pacioli._base_base_tuple(
lcl_y, 
lcl_x, 
lcl_d), 
Pacioli._base_base_tuple(
lcl_y, 
lcl_y, 
lcl_e), 
Pacioli._base_base_tuple(
lcl_y, 
lcl_z, 
lcl_f), 
Pacioli._base_base_tuple(
lcl_z, 
lcl_x, 
lcl_g), 
Pacioli._base_base_tuple(
lcl_z, 
lcl_y, 
lcl_h), 
Pacioli._base_base_tuple(
lcl_z, 
lcl_z, 
lcl_i)]));})(
Pacioli._coords(2,3,[['z','index__geometry_geometry_Geom3']]));})(
Pacioli._coords(1,3,[['y','index__geometry_geometry_Geom3']]));})(
Pacioli._coords(0,3,[['x','index__geometry_geometry_Geom3']]));
}

Pacioli._geometry_geometry_z_rotation = function (lcl_angle) {
return Pacioli._geometry_geometry_matrix3d(
Pacioli._base_matrix_cos(
lcl_angle), 
Pacioli._base_matrix_negative(
Pacioli._base_matrix_sin(
lcl_angle)), 
Pacioli._const(0), 
Pacioli._base_matrix_sin(
lcl_angle), 
Pacioli._base_matrix_cos(
lcl_angle), 
Pacioli._const(0), 
Pacioli._const(0), 
Pacioli._const(0), 
Pacioli._const(1));
}

Pacioli._geometry_geometry_y_rotation = function (lcl_angle) {
return Pacioli._geometry_geometry_matrix3d(
Pacioli._base_matrix_cos(
lcl_angle), 
Pacioli._const(0), 
Pacioli._base_matrix_sin(
lcl_angle), 
Pacioli._const(0), 
Pacioli._const(1), 
Pacioli._const(0), 
Pacioli._base_matrix_negative(
Pacioli._base_matrix_sin(
lcl_angle)), 
Pacioli._const(0), 
Pacioli._base_matrix_cos(
lcl_angle));
}

Pacioli._geometry_geometry_x_rotation = function (lcl_angle) {
return Pacioli._geometry_geometry_matrix3d(
Pacioli._const(1), 
Pacioli._const(0), 
Pacioli._const(0), 
Pacioli._const(0), 
Pacioli._base_matrix_cos(
lcl_angle), 
Pacioli._base_matrix_negative(
Pacioli._base_matrix_sin(
lcl_angle)), 
Pacioli._const(0), 
Pacioli._base_matrix_sin(
lcl_angle), 
Pacioli._base_matrix_cos(
lcl_angle));
}

Pacioli._geometry_geometry_euler_rotation = function (lcl_x_angle, lcl_y_angle, lcl_z_angle) {
return Pacioli._base_matrix_mmult(
Pacioli._base_matrix_mmult(
Pacioli._geometry_geometry_z_rotation(
lcl_z_angle), 
Pacioli._geometry_geometry_y_rotation(
lcl_y_angle)), 
Pacioli._geometry_geometry_x_rotation(
lcl_x_angle));
}

Pacioli.model_shell_body = function (lcl_record) {
return Pacioli._base_base_apply(
function (lcl_settings, lcl_body, lcl_meshes) {  return lcl_body;}, 
lcl_record);
}

Pacioli.model_shell_current_size = function (lcl_shell) {
return Pacioli._base_list_list_size(
Pacioli.model_shell_body(
lcl_shell));
}

Pacioli.model_settings_factor = function (lcl_record) {
return Pacioli._base_base_apply(
function (lcl_initial, lcl_gvm, lcl_factor, lcl_nr_ticks, lcl_landmarks) {  return lcl_factor;}, 
lcl_record);
}

Pacioli.model_settings_landmarks = function (lcl_record) {
return Pacioli._base_base_apply(
function (lcl_initial, lcl_gvm, lcl_factor, lcl_nr_ticks, lcl_landmarks) {  return lcl_landmarks;}, 
lcl_record);
}

Pacioli.model_shell_meshes = function (lcl_record) {
return Pacioli._base_base_apply(
function (lcl_settings, lcl_body, lcl_meshes) {  return lcl_meshes;}, 
lcl_record);
}

Pacioli.curve_sum_curves = function (lcl_x, lcl_y) {
return (function (lcl__c_accu11) {  return Pacioli._base_list_loop_list(
lcl__c_accu11, 
function (lcl__c_accu9, lcl__c_tup10) {  return Pacioli._base_base_apply(
function (lcl_a, lcl_b) {  return Pacioli._base_system__add_mut(
lcl__c_accu9, 
Pacioli._base_matrix_sum(
lcl_a, 
lcl_b));}, 
lcl__c_tup10);}, 
Pacioli._base_list_zip(
lcl_x, 
lcl_y));})(
Pacioli._base_list_empty_list(
));
}

Pacioli.curve_transform_curve = function (lcl_curve, lcl_matrix) {
return (function (lcl__c_accu13) {  return Pacioli._base_list_loop_list(
lcl__c_accu13, 
function (lcl__c_accu12, lcl_x) {  return Pacioli._base_system__add_mut(
lcl__c_accu12, 
Pacioli._base_matrix_mmult(
lcl_matrix, 
lcl_x));}, 
lcl_curve);})(
Pacioli._base_list_empty_list(
));
}

Pacioli.curve_scale_curve = function (lcl_curve, lcl_factor) {
return (function (lcl__c_accu15) {  return Pacioli._base_list_loop_list(
lcl__c_accu15, 
function (lcl__c_accu14, lcl_x) {  return Pacioli._base_system__add_mut(
lcl__c_accu14, 
Pacioli._base_matrix_scale(
lcl_factor, 
lcl_x));}, 
lcl_curve);})(
Pacioli._base_list_empty_list(
));
}

Pacioli.model_step = function (lcl_curve, lcl_gvm, lcl_growth_factor, lcl_landmarks) {
return (function (lcl_r) {  return (function (lcl_s) {  return Pacioli.curve_sum_curves(
lcl_curve, 
Pacioli.curve_transform_curve(
lcl_s, 
lcl_r));})(
Pacioli.curve_scale_curve(
lcl_gvm, 
lcl_growth_factor));})(
Pacioli.curve_curve_rotation(
lcl_curve, 
lcl_landmarks));
}

Pacioli.model_grow = function (lcl_shell, lcl_n) {
return (function (lcl_body) {  return (function (lcl_meshes) {  return (function (lcl_settings) {  return (function (lcl_initial) {  return (function (lcl_gvm) {  return (function (lcl_factor) {  return (function (lcl_nr_ticks) {  return (function (lcl_landmarks) {  return (function (lcl_m) {  return (() => {
let lcl_b;
let lcl_s;
let lcl_t;
let lcl_me;
let lcl_i;
lcl_b = (function (lcl__c_accu17) {  return Pacioli._base_list_loop_list(
lcl__c_accu17, 
function (lcl__c_accu16, lcl_x) {  return Pacioli._base_system__add_mut(
lcl__c_accu16, 
lcl_x);}, 
lcl_body);})(
Pacioli._base_list_empty_list(
));
lcl_me = (function (lcl__c_accu19) {  return Pacioli._base_list_loop_list(
lcl__c_accu19, 
function (lcl__c_accu18, lcl_x) {  return Pacioli._base_system__add_mut(
lcl__c_accu18, 
lcl_x);}, 
lcl_meshes);})(
Pacioli._base_list_empty_list(
));
lcl_s = (Pacioli._base_base_equal(
lcl_m, 
Pacioli._const(0)) ? lcl_initial : Pacioli.model_last(
lcl_body) );
lcl_i = Pacioli._const(0);
while (Pacioli._base_base_not_equal(
lcl_i, 
lcl_n)) {
lcl_t = Pacioli.model_step(
lcl_s, 
lcl_gvm, 
Pacioli.model_growth_factor(
Pacioli._base_matrix_sum(
lcl_m, 
lcl_i), 
lcl_factor, 
lcl_nr_ticks), 
lcl_landmarks);
lcl_me = Pacioli._base_system__add_mut(
lcl_me, 
Pacioli.curve_segment_mesh(
lcl_s, 
lcl_t));
lcl_b = Pacioli._base_system__add_mut(
lcl_b, 
lcl_t);
lcl_s = lcl_t;
lcl_i = Pacioli._base_matrix_sum(
lcl_i, 
Pacioli._const(1));

}

return Pacioli.model_make_shell(
lcl_settings, 
lcl_b, 
lcl_me);


})();})(
Pacioli._base_list_list_size(
lcl_body));})(
Pacioli.model_settings_landmarks(
lcl_settings));})(
Pacioli.model_settings_nr_ticks(
lcl_settings));})(
Pacioli.model_settings_factor(
lcl_settings));})(
Pacioli.model_settings_gvm(
lcl_settings));})(
Pacioli.model_settings_initial(
lcl_settings));})(
Pacioli.model_shell_settings(
lcl_shell));})(
Pacioli.model_shell_meshes(
lcl_shell));})(
Pacioli.model_shell_body(
lcl_shell));
}

Pacioli.curve_translate_curve = function (lcl_curve, lcl_offset) {
return (function (lcl__c_accu21) {  return Pacioli._base_list_loop_list(
lcl__c_accu21, 
function (lcl__c_accu20, lcl_x) {  return Pacioli._base_system__add_mut(
lcl__c_accu20, 
Pacioli._base_matrix_sum(
lcl_x, 
lcl_offset));}, 
lcl_curve);})(
Pacioli._base_list_empty_list(
));
}

Pacioli.compute__standard_misc_pi = function () {
return Pacioli._const(3.141592653589793);
}

Pacioli.info_info_body_volume_growth = function (lcl_record) {
return Pacioli._base_base_apply(
function (lcl_aperture_area, lcl_body_area_growth, lcl_body_area, lcl_body_volume_growth, lcl_body_volume) {  return lcl_body_volume_growth;}, 
lcl_record);
}

Pacioli.curve_segment_surface = function (lcl_curve, lcl_next) {
return (function (lcl_n) {  return (Pacioli._base_matrix_less(
lcl_n, 
Pacioli._const(2)) ? Pacioli._base_list_empty_list(
) : Pacioli._base_list_append(
(function (lcl__c_accu23) {  return Pacioli._base_list_loop_list(
lcl__c_accu23, 
function (lcl__c_accu22, lcl_i) {  return Pacioli._base_system__add_mut(
lcl__c_accu22, 
Pacioli._base_base_tuple(
Pacioli._base_list_nth(
lcl_i, 
lcl_curve), 
Pacioli._base_list_nth(
lcl_i, 
lcl_next), 
Pacioli._base_list_nth(
Pacioli._base_matrix_sum(
lcl_i, 
Pacioli._const(1)), 
lcl_curve)));}, 
Pacioli._base_list_naturals(
Pacioli._base_matrix_minus(
lcl_n, 
Pacioli._const(1))));})(
Pacioli._base_list_empty_list(
)), 
(function (lcl__c_accu25) {  return Pacioli._base_list_loop_list(
lcl__c_accu25, 
function (lcl__c_accu24, lcl_i) {  return Pacioli._base_system__add_mut(
lcl__c_accu24, 
Pacioli._base_base_tuple(
Pacioli._base_list_nth(
lcl_i, 
lcl_next), 
Pacioli._base_list_nth(
Pacioli._base_matrix_sum(
lcl_i, 
Pacioli._const(1)), 
lcl_next), 
Pacioli._base_list_nth(
Pacioli._base_matrix_sum(
lcl_i, 
Pacioli._const(1)), 
lcl_curve)));}, 
Pacioli._base_list_naturals(
Pacioli._base_matrix_minus(
lcl_n, 
Pacioli._const(1))));})(
Pacioli._base_list_empty_list(
))) );})(
Pacioli._base_list_list_size(
lcl_curve));
}

Pacioli.curve_segment_closed_surface = function (lcl_curve, lcl_next) {
return Pacioli._base_list_append(
Pacioli.curve_segment_surface(
lcl_curve, 
lcl_next), 
Pacioli._base_list_append(
Pacioli.curve_curve_surface(
lcl_curve), 
Pacioli.curve_curve_surface(
Pacioli._base_list_reverse(
lcl_next))));
}

Pacioli.compute__graphics_path_default_path_color = function () {
return Pacioli._graphics_color_make_color(
"#222222");
}

Pacioli._graphics_path_default_path = function (lcl_vecs) {
return Pacioli._base_base_tuple(
lcl_vecs, 
Pacioli.fetchValue('_graphics_path', 'default_path_color'));
}

Pacioli.curve_curve_path = function (lcl_curve) {
return Pacioli._graphics_path_default_path(
lcl_curve);
}

Pacioli._geometry_geometry_triangle_area = function (lcl_x, lcl_y, lcl_z) {
return Pacioli._base_matrix_divide(
Pacioli._standard_matrix_norm(
Pacioli._geometry_geometry_cross(
Pacioli._base_matrix_minus(
lcl_y, 
lcl_x), 
Pacioli._base_matrix_minus(
lcl_z, 
lcl_x))), 
Pacioli._const(2));
}

Pacioli._standard_misc__list_sum = function (lcl_x) {
return Pacioli._base_list_fold_list(
Pacioli.fetchValue('_base_matrix', 'sum'), 
lcl_x);
}

Pacioli._geometry_geometry_surface_area = function (lcl_surface) {
return Pacioli._standard_misc__list_sum(
(function (lcl__c_accu27) {  return Pacioli._base_list_loop_list(
lcl__c_accu27, 
function (lcl__c_accu26, lcl_x) {  return Pacioli._base_system__add_mut(
lcl__c_accu26, 
Pacioli._base_base_apply(
Pacioli.fetchValue('_geometry_geometry', 'triangle_area'), 
lcl_x));}, 
lcl_surface);})(
Pacioli._base_list_empty_list(
)));
}

Pacioli.model_absolute_aperture_coords = function (lcl_path, lcl_unit) {
return (() => {
let lcl_x;
let lcl_y;
let lcl_coords;
let lcl_direction;
lcl_direction = Pacioli._base_matrix_multiply(
Pacioli._const(0), 
Pacioli._unitmat([['radian',1]], [], [], [], []));
lcl_x = Pacioli._base_matrix_multiply(
Pacioli._const(0), 
lcl_unit);
lcl_y = Pacioli._base_matrix_multiply(
Pacioli._const(0), 
lcl_unit);
lcl_coords = Pacioli.tagList([Pacioli._base_base_tuple(
lcl_x, 
lcl_y)]);
for(const tv0 of (lcl_path.items)) {
const [lcl_angle,lcl_distance] =tv0.items;
lcl_direction = Pacioli._base_matrix_sum(
lcl_direction, 
lcl_angle);
lcl_x = Pacioli._base_matrix_sum(
lcl_x, 
Pacioli._base_matrix_multiply(
lcl_distance, 
Pacioli._base_matrix_sin(
lcl_direction)));
lcl_y = Pacioli._base_matrix_sum(
lcl_y, 
Pacioli._base_matrix_multiply(
lcl_distance, 
Pacioli._base_matrix_cos(
lcl_direction)));
lcl_coords = Pacioli._base_list_cons(
Pacioli._base_base_tuple(
lcl_x, 
lcl_y), 
lcl_coords);

}
return lcl_coords;


})();
}

Pacioli._standard_misc_approximates = function (lcl_x, lcl_y, lcl_decs) {
return (function (lcl_diff) {  return Pacioli._base_matrix_less_eq(
Pacioli._base_matrix_magnitude(
lcl_diff), 
Pacioli._base_matrix_scale_down(
Pacioli._base_matrix_support(
lcl_diff), 
Pacioli._base_matrix_expt(
Pacioli._const(10), 
Pacioli._base_matrix_magnitude(
lcl_decs))));})(
Pacioli._base_matrix_abs(
Pacioli._base_matrix_minus(
lcl_x, 
lcl_y)));
}

Pacioli.info_with_info_body_volume_growth = function (lcl_body_volume_growth, lcl_record) {
return Pacioli._base_base_apply(
function (lcl_aperture_area, lcl_body_area_growth, lcl_body_area, lcl__, lcl_body_volume) {  return Pacioli._base_base_tuple(
lcl_aperture_area, 
lcl_body_area_growth, 
lcl_body_area, 
lcl_body_volume_growth, 
lcl_body_volume);}, 
lcl_record);
}

Pacioli.info_with_info_body_area_growth = function (lcl_body_area_growth, lcl_record) {
return Pacioli._base_base_apply(
function (lcl_aperture_area, lcl__, lcl_body_area, lcl_body_volume_growth, lcl_body_volume) {  return Pacioli._base_base_tuple(
lcl_aperture_area, 
lcl_body_area_growth, 
lcl_body_area, 
lcl_body_volume_growth, 
lcl_body_volume);}, 
lcl_record);
}

Pacioli.model_axis_point = function (lcl_shell) {
return (function (lcl_body) {  return (function (lcl_n) {  return (Pacioli._base_base_equal(
lcl_n, 
Pacioli._const(0)) ? Pacioli._base_matrix_scale(
Pacioli._base_matrix_multiply(
Pacioli._const(0), 
Pacioli.model_shell_unit(
lcl_shell)), 
Pacioli._unitmat([], ['index__geometry_geometry_Geom3'], [], [], [])) : Pacioli._base_matrix_scale(
Pacioli._base_matrix_divide(
Pacioli._const(1), 
lcl_n), 
Pacioli._standard_misc__list_sum(
(function (lcl__c_accu29) {  return Pacioli._base_list_loop_list(
lcl__c_accu29, 
function (lcl__c_accu28, lcl_x) {  return Pacioli._base_system__add_mut(
lcl__c_accu28, 
Pacioli.curve_curve_nth(
Pacioli._const(0), 
lcl_x));}, 
lcl_body);})(
Pacioli._base_list_empty_list(
)))) );})(
Pacioli._base_list_list_size(
lcl_body));})(
Pacioli.model_shell_body(
lcl_shell));
}

Pacioli.model_with_settings_initial = function (lcl_initial, lcl_record) {
return Pacioli._base_base_apply(
function (lcl__, lcl_gvm, lcl_factor, lcl_nr_ticks, lcl_landmarks) {  return Pacioli._base_base_tuple(
lcl_initial, 
lcl_gvm, 
lcl_factor, 
lcl_nr_ticks, 
lcl_landmarks);}, 
lcl_record);
}

Pacioli._geometry_geometry_surface_volume = function (lcl_surface) {
return Pacioli._base_matrix_abs(
Pacioli._standard_misc__list_sum(
(function (lcl__c_accu31) {  return Pacioli._base_list_loop_list(
lcl__c_accu31, 
function (lcl__c_accu30, lcl_x) {  return Pacioli._base_system__add_mut(
lcl__c_accu30, 
Pacioli._base_base_apply(
Pacioli.fetchValue('_geometry_geometry', 'signed_volume'), 
lcl_x));}, 
lcl_surface);})(
Pacioli._base_list_empty_list(
))));
}

Pacioli.curve_segment_volume = function (lcl_curve, lcl_next) {
return Pacioli._geometry_geometry_surface_volume(
Pacioli.curve_segment_closed_surface(
lcl_curve, 
lcl_next));
}

Pacioli.model_growth_vector_map = function (lcl_curve, lcl_translation, lcl_growth_constant, lcl_rotation, lcl_landmarks) {
return (function (lcl_inv_rot) {  return (function (lcl_s) {  return (function (lcl_t) {  return (function (lcl_u) {  return (function (lcl_diff) {  return Pacioli.curve_transform_curve(
lcl_diff, 
lcl_inv_rot);})(
Pacioli.curve_sum_curves(
lcl_u, 
Pacioli.curve_scale_curve(
lcl_curve, 
Pacioli._base_matrix_negative(
Pacioli._const(1)))));})(
Pacioli.curve_translate_curve(
lcl_t, 
lcl_translation));})(
Pacioli.curve_transform_curve(
lcl_s, 
lcl_rotation));})(
Pacioli.curve_scale_curve(
lcl_curve, 
lcl_growth_constant));})(
Pacioli._standard_matrix_inverse(
Pacioli.curve_curve_rotation(
lcl_curve, 
lcl_landmarks)));
}

Pacioli.info_with_info_body_volume = function (lcl_body_volume, lcl_record) {
return Pacioli._base_base_apply(
function (lcl_aperture_area, lcl_body_area_growth, lcl_body_area, lcl_body_volume_growth, lcl__) {  return Pacioli._base_base_tuple(
lcl_aperture_area, 
lcl_body_area_growth, 
lcl_body_area, 
lcl_body_volume_growth, 
lcl_body_volume);}, 
lcl_record);
}

Pacioli._standard_misc__list_all = function (lcl_x) {
return (Pacioli._base_base_equal(
lcl_x, 
Pacioli._base_list_empty_list(
)) ? true : Pacioli._base_list_fold_list(
function (lcl_a, lcl_b) {  return (lcl_a ? lcl_b : false );}, 
lcl_x) );
}

Pacioli.info_with_info_body_area = function (lcl_body_area, lcl_record) {
return Pacioli._base_base_apply(
function (lcl_aperture_area, lcl_body_area_growth, lcl__, lcl_body_volume_growth, lcl_body_volume) {  return Pacioli._base_base_tuple(
lcl_aperture_area, 
lcl_body_area_growth, 
lcl_body_area, 
lcl_body_volume_growth, 
lcl_body_volume);}, 
lcl_record);
}

Pacioli.curve_segment_area = function (lcl_curve, lcl_next) {
return Pacioli._geometry_geometry_surface_area(
Pacioli.curve_segment_surface(
lcl_curve, 
lcl_next));
}

Pacioli.info_info_body_area_growth = function (lcl_record) {
return Pacioli._base_base_apply(
function (lcl_aperture_area, lcl_body_area_growth, lcl_body_area, lcl_body_volume_growth, lcl_body_volume) {  return lcl_body_area_growth;}, 
lcl_record);
}

Pacioli.curve_curves_equal = function (lcl_x, lcl_y, lcl_decimals) {
return (Pacioli._base_base_equal(
Pacioli._base_list_list_size(
lcl_x), 
Pacioli._base_list_list_size(
lcl_y)) ? Pacioli._standard_misc__list_all(
(function (lcl__c_accu34) {  return Pacioli._base_list_loop_list(
lcl__c_accu34, 
function (lcl__c_accu32, lcl__c_tup33) {  return Pacioli._base_base_apply(
function (lcl_a, lcl_b) {  return Pacioli._base_system__add_mut(
lcl__c_accu32, 
Pacioli._standard_misc_approximates(
lcl_a, 
lcl_b, 
lcl_decimals));}, 
lcl__c_tup33);}, 
Pacioli._base_list_zip(
lcl_x, 
lcl_y));})(
Pacioli._base_list_empty_list(
))) : false );
}

Pacioli.model_shell_initial_curve = function (lcl_shell) {
return Pacioli.curve_curve_path(
Pacioli.model_settings_initial(
Pacioli.model_shell_settings(
lcl_shell)));
}

Pacioli.info_last_segment_info = function (lcl_info) {
return Pacioli._base_base_apply(
function (lcl_aperture_area, lcl_body_area_growth, lcl_body_area, lcl_body_volume_growth, lcl_body_volume) {  return Pacioli._base_base_tuple(
Pacioli.model_last(
lcl_aperture_area), 
Pacioli.model_last(
lcl_body_area_growth), 
Pacioli.model_last(
lcl_body_area), 
Pacioli.model_last(
lcl_body_volume_growth), 
Pacioli.model_last(
lcl_body_volume));}, 
lcl_info);
}

Pacioli.model_make_settings = function (lcl_initial, lcl_gvm, lcl_factor, lcl_nr_ticks, lcl_landmarks) {
return Pacioli._base_base_tuple(
lcl_initial, 
lcl_gvm, 
lcl_factor, 
lcl_nr_ticks, 
lcl_landmarks);
}

Pacioli.model_initial_shell = function (lcl_coords, lcl_offset, lcl_displacement, lcl_roz, lcl_mu, lcl_growth_constant, lcl_theta_x, lcl_theta_y, lcl_theta_z, lcl_segments, lcl_fudge) {
return (function (lcl_curve) {  return (function (lcl_landmarks) {  return (function (lcl_s) {  return (function (lcl_t) {  return (function (lcl_u) {  return (function (lcl_r) {  return (function (lcl_gvm) {  return Pacioli.model_make_shell(
Pacioli.model_make_settings(
lcl_u, 
lcl_gvm, 
lcl_growth_constant, 
lcl_segments, 
lcl_landmarks), 
Pacioli._base_list_empty_list(
), 
Pacioli._base_list_empty_list(
));})(
Pacioli.model_growth_vector_map(
lcl_u, 
lcl_displacement, 
lcl_growth_constant, 
lcl_r, 
lcl_landmarks));})(
Pacioli._geometry_geometry_euler_rotation(
lcl_theta_x, 
lcl_theta_y, 
lcl_theta_z));})(
Pacioli.curve_transform_curve(
lcl_t, 
Pacioli._geometry_geometry_euler_rotation(
lcl_mu, 
Pacioli._base_matrix_multiply(
Pacioli._const(0), 
Pacioli._unitmat([['radian',1]], [], [], [], [])), 
Pacioli._base_matrix_multiply(
Pacioli._const(0), 
Pacioli._unitmat([['radian',1]], [], [], [], [])))));})(
Pacioli.curve_translate_curve(
lcl_s, 
lcl_offset));})(
Pacioli.curve_scale_curve(
lcl_curve, 
lcl_roz));})(
Pacioli.model_borders(
lcl_coords));})(
Pacioli.curve_make_curve(
(function (lcl__c_accu37) {  return Pacioli._base_list_loop_list(
lcl__c_accu37, 
function (lcl__c_accu35, lcl__c_tup36) {  return Pacioli._base_base_apply(
function (lcl_x, lcl_z) {  return Pacioli._base_system__add_mut(
lcl__c_accu35, 
Pacioli._geometry_geometry_vector3d(
lcl_x, 
Pacioli._base_matrix_multiply(
Pacioli._const(0), 
lcl_x), 
lcl_z));}, 
lcl__c_tup36);}, 
lcl_coords);})(
Pacioli._base_list_empty_list(
))));
}

Pacioli.info_extend_shell_info = function (lcl_shell, lcl_info, lcl_n) {
return Pacioli._base_base_apply(
function (lcl_aperture_area, lcl_body_area_growth, lcl_body_area, lcl_body_volume_growth, lcl_body_volume) {  return (function (lcl_body) {  return ((lcl_body_area, lcl_body_area_growth, lcl_body_volume_growth, lcl_aperture_area, lcl_body_volume) => {
let lcl_area;
let lcl_ss;
let lcl_a;
let lcl_b;
let lcl_start;
let lcl_i;
let lcl_volume;
let lcl_vss;
let lcl_sass;
let lcl_cb;
lcl_start = Pacioli._base_matrix_minus(
Pacioli._base_list_list_size(
lcl_aperture_area), 
Pacioli._const(1));
lcl_area = Pacioli.model_last(
lcl_body_area);
lcl_volume = Pacioli.model_last(
lcl_body_volume);
lcl_i = Pacioli._const(0);
while (Pacioli._base_base_not_equal(
lcl_i, 
lcl_n)) {
lcl_a = Pacioli._base_list_nth(
Pacioli._base_matrix_max(
Pacioli._const(0), 
Pacioli._base_matrix_minus(
Pacioli._base_matrix_sum(
lcl_start, 
lcl_i), 
Pacioli._const(1))), 
lcl_body);
lcl_b = Pacioli._base_list_nth(
Pacioli._base_matrix_sum(
lcl_start, 
lcl_i), 
lcl_body);
lcl_cb = Pacioli.curve_curve_surface(
Pacioli.curve_curve_reverse(
lcl_b));
lcl_ss = Pacioli.curve_segment_surface(
lcl_a, 
lcl_b);
lcl_sass = Pacioli._geometry_geometry_surface_area(
lcl_ss);
lcl_vss = Pacioli._geometry_geometry_surface_volume(
Pacioli._base_list_append(
lcl_ss, 
Pacioli._base_list_append(
Pacioli.curve_curve_surface(
lcl_a), 
lcl_cb)));
lcl_area = Pacioli._base_matrix_sum(
lcl_area, 
lcl_sass);
lcl_volume = Pacioli._base_matrix_sum(
lcl_volume, 
lcl_vss);
lcl_aperture_area = Pacioli._base_system__add_mut(
lcl_aperture_area, 
Pacioli._geometry_geometry_surface_area(
lcl_cb));
lcl_body_area_growth = Pacioli._base_system__add_mut(
lcl_body_area_growth, 
lcl_sass);
lcl_body_area = Pacioli._base_system__add_mut(
lcl_body_area, 
lcl_area);
lcl_body_volume_growth = Pacioli._base_system__add_mut(
lcl_body_volume_growth, 
lcl_vss);
lcl_body_volume = Pacioli._base_system__add_mut(
lcl_body_volume, 
lcl_volume);
lcl_i = Pacioli._base_matrix_sum(
lcl_i, 
Pacioli._const(1));

}

return Pacioli.info_make_info(
lcl_aperture_area, 
lcl_body_area_growth, 
lcl_body_area, 
lcl_body_volume_growth, 
lcl_body_volume);


})(lcl_body_area, lcl_body_area_growth, lcl_body_volume_growth, lcl_aperture_area, lcl_body_volume);})(
Pacioli.model_shell_body(
lcl_shell));}, 
lcl_info);
}

Pacioli.info_info_aperture_area = function (lcl_record) {
return Pacioli._base_base_apply(
function (lcl_aperture_area, lcl_body_area_growth, lcl_body_area, lcl_body_volume_growth, lcl_body_volume) {  return lcl_aperture_area;}, 
lcl_record);
}

Pacioli.info_with_info_aperture_area = function (lcl_aperture_area, lcl_record) {
return Pacioli._base_base_apply(
function (lcl__, lcl_body_area_growth, lcl_body_area, lcl_body_volume_growth, lcl_body_volume) {  return Pacioli._base_base_tuple(
lcl_aperture_area, 
lcl_body_area_growth, 
lcl_body_area, 
lcl_body_volume_growth, 
lcl_body_volume);}, 
lcl_record);
}

Pacioli.model_with_settings_nr_ticks = function (lcl_nr_ticks, lcl_record) {
return Pacioli._base_base_apply(
function (lcl_initial, lcl_gvm, lcl_factor, lcl__, lcl_landmarks) {  return Pacioli._base_base_tuple(
lcl_initial, 
lcl_gvm, 
lcl_factor, 
lcl_nr_ticks, 
lcl_landmarks);}, 
lcl_record);
}

Pacioli.model_create_shell = function (lcl_aperture, lcl_offset, lcl_outward, lcl_upward, lcl_growth_scale, lcl_growth_orientation, lcl_growth_constant, lcl_rotation_x, lcl_rotation_y, lcl_rotation_z, lcl_segments, lcl_unit) {
return Pacioli.model_initial_shell(
Pacioli.model_absolute_aperture_coords(
lcl_aperture, 
lcl_unit), 
Pacioli._geometry_geometry_vector3d(
lcl_offset, 
Pacioli._base_matrix_multiply(
Pacioli._const(0), 
lcl_unit), 
Pacioli._base_matrix_multiply(
Pacioli._const(0), 
lcl_unit)), 
Pacioli._geometry_geometry_vector3d(
lcl_outward, 
Pacioli._base_matrix_multiply(
Pacioli._const(0), 
lcl_unit), 
lcl_upward), 
lcl_growth_scale, 
lcl_growth_orientation, 
lcl_growth_constant, 
lcl_rotation_x, 
lcl_rotation_y, 
lcl_rotation_z, 
lcl_segments, 
Pacioli._const(1));
}
Pacioli.compute_sbase_mole = function () {
return {symbol: "mol"}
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

Pacioli.compute_index__geometry_geometry_Geom2 = function () {
return Pacioli._index('index__geometry_geometry_Geom2', 'Geom2', Pacioli.tagList([ "x","y" ]))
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

Pacioli.shells_my_path_b = function () {
return Pacioli.tagList([Pacioli._base_base_tuple(
Pacioli._base_matrix_multiply(
Pacioli._const(0.3), 
Pacioli._unitmat([['radian',1]], [], [], [], [])), 
Pacioli._base_matrix_multiply(
Pacioli._const(0.25), 
Pacioli._unitmat([['milli:metre',1]], [], [], [], []))), 
Pacioli._base_base_tuple(
Pacioli._base_matrix_multiply(
Pacioli._const(0.6), 
Pacioli._unitmat([['radian',1]], [], [], [], [])), 
Pacioli._base_matrix_multiply(
Pacioli._const(0.25), 
Pacioli._unitmat([['milli:metre',1]], [], [], [], []))), 
Pacioli._base_base_tuple(
Pacioli._base_matrix_negative(
Pacioli._base_matrix_multiply(
Pacioli._const(0.3), 
Pacioli._unitmat([['radian',1]], [], [], [], []))), 
Pacioli._base_matrix_multiply(
Pacioli._const(0.25), 
Pacioli._unitmat([['milli:metre',1]], [], [], [], []))), 
Pacioli._base_base_tuple(
Pacioli._base_matrix_multiply(
Pacioli._const(0.6), 
Pacioli._unitmat([['radian',1]], [], [], [], [])), 
Pacioli._base_matrix_multiply(
Pacioli._const(1.25), 
Pacioli._unitmat([['milli:metre',1]], [], [], [], []))), 
Pacioli._base_base_tuple(
Pacioli._base_matrix_negative(
Pacioli._base_matrix_multiply(
Pacioli._const(0.6), 
Pacioli._unitmat([['radian',1]], [], [], [], []))), 
Pacioli._base_matrix_multiply(
Pacioli._const(0.25), 
Pacioli._unitmat([['milli:metre',1]], [], [], [], []))), 
Pacioli._base_base_tuple(
Pacioli._base_matrix_multiply(
Pacioli._const(0.3), 
Pacioli._unitmat([['radian',1]], [], [], [], [])), 
Pacioli._base_matrix_multiply(
Pacioli._const(0.25), 
Pacioli._unitmat([['milli:metre',1]], [], [], [], []))), 
Pacioli._base_base_tuple(
Pacioli._base_matrix_multiply(
Pacioli._const(0.3), 
Pacioli._unitmat([['radian',1]], [], [], [], [])), 
Pacioli._base_matrix_multiply(
Pacioli._const(0.25), 
Pacioli._unitmat([['milli:metre',1]], [], [], [], []))), 
Pacioli._base_base_tuple(
Pacioli._base_matrix_multiply(
Pacioli._const(0.3), 
Pacioli._unitmat([['radian',1]], [], [], [], [])), 
Pacioli._base_matrix_multiply(
Pacioli._const(0.25), 
Pacioli._unitmat([['milli:metre',1]], [], [], [], []))), 
Pacioli._base_base_tuple(
Pacioli._base_matrix_multiply(
Pacioli._const(0.3), 
Pacioli._unitmat([['radian',1]], [], [], [], [])), 
Pacioli._base_matrix_multiply(
Pacioli._const(0.25), 
Pacioli._unitmat([['milli:metre',1]], [], [], [], []))), 
Pacioli._base_base_tuple(
Pacioli._base_matrix_multiply(
Pacioli._const(0.3), 
Pacioli._unitmat([['radian',1]], [], [], [], [])), 
Pacioli._base_matrix_multiply(
Pacioli._const(0.25), 
Pacioli._unitmat([['milli:metre',1]], [], [], [], []))), 
Pacioli._base_base_tuple(
Pacioli._base_matrix_multiply(
Pacioli._const(0.3), 
Pacioli._unitmat([['radian',1]], [], [], [], [])), 
Pacioli._base_matrix_multiply(
Pacioli._const(0.25), 
Pacioli._unitmat([['milli:metre',1]], [], [], [], []))), 
Pacioli._base_base_tuple(
Pacioli._base_matrix_multiply(
Pacioli._const(0.3), 
Pacioli._unitmat([['radian',1]], [], [], [], [])), 
Pacioli._base_matrix_multiply(
Pacioli._const(0.25), 
Pacioli._unitmat([['milli:metre',1]], [], [], [], []))), 
Pacioli._base_base_tuple(
Pacioli._base_matrix_multiply(
Pacioli._const(0.3), 
Pacioli._unitmat([['radian',1]], [], [], [], [])), 
Pacioli._base_matrix_multiply(
Pacioli._const(0.25), 
Pacioli._unitmat([['milli:metre',1]], [], [], [], []))), 
Pacioli._base_base_tuple(
Pacioli._base_matrix_multiply(
Pacioli._const(0.3), 
Pacioli._unitmat([['radian',1]], [], [], [], [])), 
Pacioli._base_matrix_multiply(
Pacioli._const(0.25), 
Pacioli._unitmat([['milli:metre',1]], [], [], [], [])))]);
}

Pacioli.shells_rectangle_path = function (lcl_w, lcl_h) {
return (function (lcl_turn) {  return Pacioli.tagList([Pacioli._base_base_tuple(
Pacioli._base_matrix_multiply(
Pacioli._const(0), 
Pacioli._unitmat([['radian',1]], [], [], [], [])), 
Pacioli._base_matrix_divide(
lcl_h, 
Pacioli._const(2))), 
Pacioli._base_base_tuple(
lcl_turn, 
lcl_w), 
Pacioli._base_base_tuple(
lcl_turn, 
lcl_h), 
Pacioli._base_base_tuple(
lcl_turn, 
lcl_w)]);})(
Pacioli._base_matrix_divide(
Pacioli._base_matrix_multiply(
Pacioli.fetchValue('_standard_misc', 'pi'), 
Pacioli._unitmat([['radian',1]], [], [], [], [])), 
Pacioli._const(2)));
}

Pacioli.shells_my_path_c = function () {
return Pacioli.shells_rectangle_path(
Pacioli._base_matrix_multiply(
Pacioli._const(0.5), 
Pacioli._unitmat([['milli:metre',1]], [], [], [], [])), 
Pacioli._base_matrix_multiply(
Pacioli._const(0.5), 
Pacioli._unitmat([['milli:metre',1]], [], [], [], [])));
}

Pacioli.shells_circle_path = function (lcl_n, lcl_d) {
return (function (lcl_angle) {  return (function (lcl__c_accu39) {  return Pacioli._base_list_loop_list(
lcl__c_accu39, 
function (lcl__c_accu38, lcl_i) {  return (function (lcl_a) {  return Pacioli._base_system__add_mut(
lcl__c_accu38, 
Pacioli._base_base_tuple(
lcl_a, 
lcl_d));})(
(Pacioli._base_base_equal(
lcl_i, 
Pacioli._const(0)) ? Pacioli._base_matrix_divide(
lcl_angle, 
Pacioli._const(2)) : lcl_angle ));}, 
Pacioli._base_list_naturals(
Pacioli._base_matrix_minus(
lcl_n, 
Pacioli._const(1))));})(
Pacioli._base_list_empty_list(
));})(
Pacioli._base_matrix_divide(
Pacioli._base_matrix_multiply(
Pacioli._base_matrix_multiply(
Pacioli._const(2), 
Pacioli.fetchValue('_standard_misc', 'pi')), 
Pacioli._unitmat([['radian',1]], [], [], [], [])), 
lcl_n));
}

Pacioli.shells_my_path_a = function () {
return Pacioli.shells_circle_path(
Pacioli._const(17), 
Pacioli._base_matrix_multiply(
Pacioli._const(0.2), 
Pacioli._unitmat([['milli:metre',1]], [], [], [], [])));
}

Pacioli.shells_test_shell = function () {
return (function (lcl_deg) {  return (function (lcl_shell_vec) {  return (function (lcl_aperture_coords) {  return Pacioli.model_grow(
Pacioli.model_initial_shell(
lcl_aperture_coords, 
(lcl_shell_vec)(
Pacioli._const(0), 
Pacioli._const(0), 
Pacioli._const(0)), 
(lcl_shell_vec)(
Pacioli._base_matrix_negative(
Pacioli._const(0.05)), 
Pacioli._const(0), 
Pacioli._base_matrix_negative(
Pacioli._const(0.02))), 
Pacioli._const(1), 
Pacioli._base_matrix_multiply(
Pacioli._const(0), 
lcl_deg), 
Pacioli._const(1.02), 
Pacioli._base_matrix_multiply(
Pacioli._const(0), 
lcl_deg), 
Pacioli._base_matrix_multiply(
Pacioli._const(0), 
lcl_deg), 
Pacioli._base_matrix_multiply(
Pacioli._const(10), 
lcl_deg), 
Pacioli._const(2), 
Pacioli._const(1)), 
Pacioli._const(2));})(
Pacioli.model_absolute_aperture_coords(
Pacioli.shells_my_path_a(
), 
Pacioli._unitmat([['milli:metre',1]], [], [], [], [])));})(
function (lcl_x, lcl_y, lcl_z) {  return Pacioli._geometry_geometry_vector3d(
Pacioli._base_matrix_multiply(
lcl_x, 
Pacioli._unitmat([['milli:metre',1]], [], [], [], [])), 
Pacioli._base_matrix_multiply(
lcl_y, 
Pacioli._unitmat([['milli:metre',1]], [], [], [], [])), 
Pacioli._base_matrix_multiply(
lcl_z, 
Pacioli._unitmat([['milli:metre',1]], [], [], [], [])));});})(
Pacioli._base_matrix_divide(
Pacioli._base_matrix_multiply(
Pacioli._base_matrix_multiply(
Pacioli._const(2), 
Pacioli.fetchValue('_standard_misc', 'pi')), 
Pacioli._unitmat([['radian',1]], [], [], [], [])), 
Pacioli._const(360)));
}
