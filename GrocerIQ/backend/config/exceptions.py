from rest_framework.views import exception_handler


def custom_exception_handler(exc, context):
    response = exception_handler(exc, context)
    if response is not None:
        errors = response.data
        if isinstance(errors, dict):
            for field, msgs in errors.items():
                if isinstance(msgs, list):
                    errors[field] = [str(m) for m in msgs]
                else:
                    errors[field] = str(msgs)
        response.data = {"errors": errors}
    return response
