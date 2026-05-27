from rest_framework.views import exception_handler


def custom_exception_handler(exc, context):
    response = exception_handler(exc, context)

    if response is not None:
        errors = response.data
        code = 'validation_error'
        message = 'Validation error occurred.'
        details = {}

        if isinstance(errors, dict):
            for field, error_list in errors.items():
                if isinstance(error_list, list):
                    details[field] = [str(e) for e in error_list]
                else:
                    details[field] = str(error_list)
            if 'detail' in errors:
                message = str(errors['detail'])
                code = 'error'
                details = {}
        elif isinstance(errors, list):
            message = str(errors[0]) if errors else message
            code = 'error'

        response.data = {
            'success': False,
            'error': {
                'code': code,
                'message': message,
                'details': details,
            },
        }

    return response
