-- Set the price for future lifetime confirmations only. Keep existing orders and subscriptions untouched.
do $migration$
declare
  v_definition text;
  v_signature regprocedure := 'public.sc_platform_confirm_lifetime(uuid,uuid,text,text)'::regprocedure;
begin
  select pg_get_functiondef(v_signature) into v_definition;
  if position('299000' in v_definition) = 0 then
    if (length(v_definition)-length(replace(v_definition,'149000','')))/6 = 2 then return; end if;
    raise exception 'Unexpected lifetime pricing definition';
  end if;
  if (length(v_definition)-length(replace(v_definition,'299000','')))/6 <> 2 then
    raise exception 'Unexpected lifetime pricing definition';
  end if;
  if has_function_privilege('anon',v_signature,'EXECUTE') or has_function_privilege('authenticated',v_signature,'EXECUTE') then
    raise exception 'Unexpected lifetime confirmation grants';
  end if;
  execute replace(v_definition,'299000','149000');
end
$migration$;
